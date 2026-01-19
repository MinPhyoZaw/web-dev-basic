function greet(name){
    return "Hello "  + name + "!";
}


function greet_two(name , age){
    return `Hello ${name} you are ${age} now !`; //readable code
} 

console.log(greet("Shelly"));
console.log(greet_two("Alice",18));