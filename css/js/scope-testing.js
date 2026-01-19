function sayHello(word){
    return ()=> console.log(word);
}

const sayHi = sayHello("world");

sayHi(); 