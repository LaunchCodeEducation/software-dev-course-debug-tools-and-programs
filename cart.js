const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Bug: -> corrected <= to be <
    // debugger; utilized debugger to pause and inspect i, cartItems[i], and total
      total += cartItems[i].price; // Bug: corrected -> cartItems[i] is now defined on the last iteration
  }
  return total;
}

function applyDiscount(total, discountRate) {
  if (discountRate <= 0 || discountRate >= 1) {
    throw new Error("Discount Rate must be > 0 and < 1");
  }

  return total - total * discountRate; // Bug: corrected -> added validation for discountRate
}

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });

  if (typeof total !== "number" || isNaN(total)) {
    throw new Error("Total must be a valid number.");
  } else if (total < 0) {
    throw new Error("Total cannot be a negative number.");
  } else {
    receipt += `Total: $${total.toFixed(2)}`; // Bug: corrected -> added logic to ensure total is a number
    return receipt;
  }
}

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;

// Utilizing debugging tools I was able to identify and correct any issues that were shown in the original file.
// Using the console tab I was able to identify and correct errors that were shown 
// Using the source tab I was able to insert breakpoints at each function