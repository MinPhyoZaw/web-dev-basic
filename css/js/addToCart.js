let cart = [] ; //array initialize 

function addToCart(product){
  if(cart.includes(product)){ // return ture
    return "Product is already in cart";
  }else { //return false
      cart.push(product);
      return  "added successfully";
  }
}

function removeFromCart(product){
  if(cart.includes(product)){
     let index = cart.indexOf(product); //0
     cart.splice(index ,1);
     return "Product removed successfully";

  }else{
    return "Product is not in cart";
  }
}


function updateCart(product , item){
  if(cart.includes(product)){
     let index = cart.indexOf(product);
     cart[index] = item;
     return "Product updated successfully"
  }else return "Product not found";
}


console.log(addToCart('coffee')) ;
console.log(addToCart('milk'));//assuming new item
console.log(addToCart('Apple')) ;
console.log(addToCart('faluda')) ;
console.log(cart);

console.log(removeFromCart('milk'));

console.log(cart);
console.log(updateCart('faluda','Domino'));
console.log(cart);