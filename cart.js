const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // Bug: <= should be <
      total += cartItems[i].price; // Bug: cartItems[i] is undefined on the last iteration
       /*I put a breakpoint at line 9, so that when I went into the developer tools in the Sources tab, I was able to step through each 
 iteration of the function! I noticed that as I stepped through, "i" reached 3 even though the indicies only go up to 2. This showed 
 me that I needed to remove the = sign from the condition because it was trying to read a property that doesn't exist (there is no index 3)!*/
  }
  return total;
}

function applyDiscount(total, discountRate) {
  /*There was no validation to check if the discount rate was a number, if it was below 0, or above 1. However, I wanted to give the user a way
  to know what kind of discount was being applied, so I added to the HTML so there could be a stament for how much of a discount is being applied.
  I used the console in the browser tools to make sure my error was beeing displayed when I tested edge cases for the discountRate. */

  //Validation
  if (typeof discountRate !== 'number' || discountRate < 0 || discountRate > 1) {
    throw new Error('Discount must be a NUMBER between 0 and 1')
  }
  //User Feedback
  if (discountRate === 0) {
    document.getElementById("discount").textContent = `No discount has been applied.`
  } else {
    document.getElementById("discount").textContent = `A discount of ${(discountRate * 100)}% has been applied`;
  }
  
  return total - total * discountRate; // Bug: Missing validation for discountRate
}

/*I was a little confused by this one, I don't see how there would be an instance when total wouldn't be a number because our calculateTotal function
returns a number, unless you were to manually type the total as a string and pass it through the function. If that's the case, then I added another 
validation like in the discountRate function, to check if the total is NaN or 0. Again, the console was very helpful if reassuring me that the error 
messages were registering when I tested edge cases!*/
function generateReceipt(cartItems, total) {
  //Validation
  if (typeof total !== 'number' || total < 0) {
    throw new Error('Total must be a positive NUMBER')
  }
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });
  receipt += `Total: $${total.toFixed(2)}`; // Bug: total may not be a number
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");
const total = calculateTotal(cart);
console.log(total);
const discountedTotal = applyDiscount(total, 0.2); // 20% discount
console.log(discountedTotal);
const receipt = generateReceipt(cart, discountedTotal);
console.log(receipt);

//I changed this so that it would just show the total of the whole cart because I added some feedback saying how much of a discount was being applied!
//I didn't want the total's to be redundant since there is also a total in the receipt!
document.getElementById("total").textContent = `Total: $${total}`;
document.getElementById("receipt").textContent = receipt;
