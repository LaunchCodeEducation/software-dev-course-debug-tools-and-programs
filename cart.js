const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Bug: <= should be <
      total += cartItems[i].price; // Bug: cartItems[i] is undefined on the last iteration because the boundaries went one step too far, trying to access an index in the cart array that doesn't exist.
  }
  return total;
}

function applyDiscount(total, discountRate) {
  if(typeof discountRate !== 'number' || discountRate < 0 || discountRate > 1){
    return total;
  }
  return total - total * discountRate; // Bug: Missing validation for discountRate
};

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
const total = calculateTotal(cart); //Fixed loop condition by turning <= into <
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;

// Summary

// Bug: cartItems[i] is undefined on the last iteration 
// The boundaries went one step too far, trying to access an index in the cart array that doesn't exist.
// I resolved this by changing the loop condition from <= to <

// Bug: Missing validation for discountRate
// Looking at the Scope, I saw a return value of $5100 when I entered a -2 discount rate which doesn't make sense so I needed to add functionality for dealing with invalid discount rates.
// When I entered a string, it also produced a value of $NaN.

// Bug: total may not be a number
// Code ran but when a non-number was passed in for a discount, the code still ran anyways and retuend that value as Nan. This meant the total price after discount was then $NaN.


