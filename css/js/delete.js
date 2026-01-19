let fruits = ['apple','banana','orange','mango'];

fruits.splice(1,0,'kiwi');  //delete
console.log(fruits);
console.log(fruits.indexOf('orange'));

function greet(name){
    return "Hello" + name;
}

const message = name => {
    return "Hello " + name; //single line function
}

const shortMessage = name => "Hello" + name; 

function addNumber (a,b){
    return a + b ;
}

const add = (a ,b) => a + b; 

console.log(message('John'));
console.log(shortMessage('Alice'));

