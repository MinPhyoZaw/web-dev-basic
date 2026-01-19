const cart_log = document.getElementById('cart-desc');
const buttons = document.getElementsByClassName('btn');
const cart_count = document.getElementById('cart-count');
const total =  document.getElementById('price');


let totalCount = 0;

//price object
let prices = {
  Coffee : 4000,
  Tea: 4000 ,
  Milk : 5000,
  Cola :800,
};

let productImages = {
  Coffee : '/img/coffee.jpg', //path as a vlaue
  Tea : '/img/tea.jpg',
  Milk: '/img/milk.png'
}

let cart = {} ; 

for (let i = 0; i < buttons.length; i++) {

  buttons[i].addEventListener('click', function () {

    totalCount++;
    cart_count.innerText = `Cart count: ${totalCount}`;

    const product = this.parentElement;
    const name = product.querySelector('.name').innerText;

    if(cart[name]){
      cart[name]++;
    }else {
      cart[name] = 1;
    }

    calulateTotalPrice();
    renderCart();
 
  
  });
}


function renderCart(){
  cart_log.innerHTML = ''; //clear cart

  for (let productName in cart){
    const li = document.createElement("li");
    li.className = 'cart-item';
    li.style.display = 'flex';
    li.style.gap = '10px' ;
    li.style.marginTop = '10px';

    const img = document.createElement('img');
    img.src = productImages[productName];
    img.width = 40;
    img.style.borderRadius = 10 ;

    const text = document.createElement("span");
    text.className = 'cart-name'
    text.innerText = `${productName} - ${cart[productName]}`;

    const plusBtn = document.createElement('button');
    plusBtn.innerText = '+' ;
    plusBtn.style.marginLeft ='10px';
    plusBtn.style.height = '20px';


    const minusBtn = document.createElement('button');
    minusBtn.innerText = '-';
    minusBtn.style.marginLeft = '5px';
    minusBtn.style.height = '20px';

    
    plusBtn.addEventListener('click', function(){
      addItem(productName);
    })

    minusBtn.addEventListener('click' , function(){
      removeItem(productName);
    })


     li.appendChild(img); //for product name
     li.appendChild(text);
     li.appendChild(plusBtn); //for + btn 
     li.appendChild(minusBtn); //for - btn
      cart_log.appendChild(li);

    // li.innerText = `${productName} - ${cart[productName]}`;
    
  }
}


function calulateTotalPrice(){
  let totalPrice = 0 ;

  for(let productName in cart){
    totalPrice += cart[productName] * prices[productName]; //cart[Coffee] prices[Coffee]

  }

  total.innerText = `Total Price : ${totalPrice}`;
}


function addItem(name){
   cart[name]++; //cart[coffee]
   totalCount++;

   cart_count.innerText = `Cart count : ${totalCount}`;
    calulateTotalPrice();
   renderCart();
  

}

function removeItem(name){
  cart[name]--;
  totalCount--;
 
  if(cart[name] ===0){
    delete cart[name];
  }

  cart_count.innerText = `Cart count : ${totalCount}`;
   calulateTotalPrice();
  renderCart();
 
}

