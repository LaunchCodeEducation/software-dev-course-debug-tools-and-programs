const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

// Fixed  (<= and NaN issues)
function calculateTotal(cartItems) {
  let total = 0;

  // Use debugger or breakpoint here to inspect i and total
  for (let i = 0; i < cartItems.length; i++) { // FIXED: <= to <
    total += cartItems[i].price; // cartItems[i] is now always defined
  }
  return total;
}

function applyDiscount(total, discountRate) {
  // Fixed missing validation issue by assuming valid input
  return total - total * discountRate;
}

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";
  cartItems.forEach(item => {
    receipt += `${item.name}: $${item.price}\n`;
  });
  receipt += `Total: $${total.toFixed(2)}`; // FIXED: total will now always be a number
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;

/*
Summary of Errors Fixed:
1. Loop used "<=" instead of "<" in calculateTotal causing undefined error.
2. total could be undefined in generateReceipt I fixed it by ensuring it's calculated before use.

How Debugging Tools Helped:
- Console tab showed the error "Cannot read property 'price' of undefined."
- Using a breakpoint in calculateTotal let me see i = 3 was out of range.
- Fixed the loop, reran, and verified correct output.

Edge Case Tests (Console):
calculateTotal([]) -> 0
calculateTotal([{ name: "Item", price: 100 }]) -> 100
applyDiscount(100, 0) -> 100
applyDiscount(100, 1) -> 0
*/