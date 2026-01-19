const products = document.getElementById('products');

const card = document.createElement('div');
card.className = "card";

const title = document.createElement('h3');
title.innerText = "Coffee";

const price = document.createElement('p');
price.innerText = "Price : 4000MMK";

const btn = document.createElement('button');
btn.innerText = "Add to cart" ;

card.appendChild(title);
card.appendChild(price);
card.appendChild(btn);

products.appendChild(card);