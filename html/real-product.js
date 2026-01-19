const log = document.getElementById('cart-log');

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', function () {

    count++;
    cartCount.innerText = count;

    const productName =
      this.parentElement.querySelector('.name').innerText;

    log.innerText = `Added: ${productName}`;
  });
}
