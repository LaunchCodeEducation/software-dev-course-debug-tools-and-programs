const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Bug: <= should be <
      total += cartItems[i].price; // Bug: cartItems[i] is undefined on the last iteration
  }
  return total;
}

function applyDiscount(total, discountRate) {
  if (discountRate < 0 || discountRate > 1 || isNaN(discountRate)){
    console.log("Invalid discount rate.");
    discountRate = 0;
  }
  return total - total * discountRate; // Bug: Missing validation for discountRate
}

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });
  receipt += `Total: $${Number(total).toFixed(2)}`; // Bug: total may not be a number
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;

console.log(total);
console.log(discountedTotal);
console.log(receipt);



/* ERRORS FOUND & FIXES
  1.In calculateTotal(), there was a loop error, causing an "undefined" error.
    To fix, I changed <= to <.
  
  2. In applyDiscount, there weren't any validation for invalid discountRate values.
    To fix, I added conditional check to make sure discountRate is between 0 and 1. If not, it will default to 0.

  3. In generateReceipt, total.toFixed failed when total was invalid.
    To fix, I wrapped total in `Number(total).toFixed(2)` to make sure formatting is correct.



HOW DEBUGGING TOOLS HELPED:
  Using the browser's dev tools made it easy to locate and fix the issues. 
  The console tab showed where the program was breaking. The sources tab and 
  breakpoints let me pause the code and inspect variable valuee. The debugger statement
  and console.log() allowed me to trace values during execution, which helped me confirm 
  that the functions worked correctly after the fixes.


*/