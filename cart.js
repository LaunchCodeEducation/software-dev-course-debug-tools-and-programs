const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { //changed from <= to <
      total += cartItems[i].price;
      // debugger; // added debugger statement in the loop
  }
  return total;
}



function applyDiscount(total, discountRate) {
  // added validation for discountRate and total
  if (typeof total !== 'number' || typeof discountRate !== 'number') {
    throw new Error('Both total and discountRate must be numbers.');
  }

  if (discountRate < 0 || discountRate > 1) {
    throw new Error('discountRate must be between 0 and 1.');
  }

  return total - total * discountRate; 
}

function generateReceipt(cartItems, total) {
  if (typeof total !== 'number') {
    throw new Error('Total must be a number.');
  }
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });
  receipt += `Total: $${total.toFixed(2)}`; 
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
const receipt = generateReceipt(cart, discountedTotal);

document.getElementById("total").textContent = `Total: $${discountedTotal}`;
document.getElementById("receipt").textContent = receipt;
