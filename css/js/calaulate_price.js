let cart = [];

function addToCart(name , price){
   cart.push({name , price});
   console.log(`${name} is added to the cart`);
}

function removeFromCart(name){
    for(let i = 0 ;i < cart.length ; i++){
        if(cart[i].name === name){  // cart[1].name === cola;
            cart.splice(i , 1);
            console.log(`${name} is deleted successfully`);
            return;
        }
    }

    console.log(`${name} is not found`)
}

function calculateTotal(){
    let total = 0;

    for(let i = 0 ; i < cart.length ; i++){
        total = cart[i].price + total;
    }
    return total;
}



addToCart('addidas' , 600);
addToCart('cola' , 700);
addToCart('pepsi' , 1800);
addToCart('shark' , 1900);

console.log(cart);
removeFromCart('pepsi');//return number
console.log(cart);
console.log(calculateTotal());
