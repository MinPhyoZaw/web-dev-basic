const buttons = document.getElementsByClassName('btn'); // HTMLCollection of add buttons
const cartCount = document.getElementById('cart-count');
const cartLog = document.getElementById('cart-log');

let totalCount = 0;
let cartItems = {}; // track product quantities

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', function() {

    const productName = this.parentElement.querySelector('.name').innerText;

    totalCount++;
    cartCount.innerText = totalCount;

    // Check if product is already in cart
    if (cartItems[productName]) {
      // Increase quantity
      cartItems[productName]++;
      // Update the log text
      const lines = cartLog.innerText.split("\n");
      for (let j = 0; j < lines.length; j++) {
        if (lines[j].startsWith(productName)) {
          lines[j] = `${productName} - Quantity: ${cartItems[productName]}`;
        }
      }
      cartLog.innerText = lines.join("\n");
    } else {
      // First time adding product
      cartItems[productName] = 1;
      cartLog.innerText += `${productName} - Quantity: 1\n`;
    }

  });
}
