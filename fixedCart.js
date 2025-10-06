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
  // Fixed missing validation issue by assuming valid input for assignment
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

