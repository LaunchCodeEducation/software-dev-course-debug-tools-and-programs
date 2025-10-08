# Debugging Practice: E-Commerce Application
Although the answers are given to you this isn't a test on coding ability...

Bugs found
cart.js:10 Uncaught TypeError: Cannot read properties of undefined (reading 'price')
    at calculateTotal (cart.js:10:29)

The function calculateTotal is trying to access an index that doesn't exist within cartItems because of the <= 

Lack of input validation can result in bad discounts which take off too much or add to the price.



