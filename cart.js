const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Fixed: changed <= to < to prevent array out of bounds
      total += cartItems[i].price;
  }
  return total;
}

function applyDiscount(total, discountRate) {
  // Validate discount rate is between 0 and 1
  if (discountRate < 0 || discountRate > 1) {
    console.error("Invalid discount rate. Must be between 0 and 1.");
    return total; // Return original total if discount is invalid
  }
  return total - total * discountRate;
}

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });
  
  // Validate that total is a number before calling toFixed
  if (typeof total !== 'number' || isNaN(total)) {
    console.error("Invalid total value. Expected a number.");
    receipt += `Total: Error - Invalid total`;
  } else {
    receipt += `Total: $${total.toFixed(2)}`;
  }
  
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");

// Add debugger statement to inspect cart contents
debugger; 

const total = calculateTotal(cart);
console.log("Calculated total:", total);

// Add debugger statement to inspect total before discount
debugger;

const discountedTotal = applyDiscount(total, 0.2); // 20% discount
console.log("Discounted total:", discountedTotal);

const receipt = generateReceipt(cart, discountedTotal);
console.log("Generated receipt:", receipt);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;
