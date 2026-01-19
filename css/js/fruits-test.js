let fruits = ["apple", "banana", "mango", "orange", "grape"];
let month = ['Jun' , "July" , 'May'];
//use spread operator 
let fruitsMonth = [...fruits , ...month];



//valus swap with destructring

let a = 20 ;
let b =40 ; //correct code

[a , b] = [b ,a];
 


let first = [1,2,3];
let second =  [4,5,6];
let third =   [7,8,9];
let result = first.concat(second ,third); // concat is built-in function



const emotions = ['🙂', '😍', '🙄', '😟']; // array
const newEmotions = emotions.join(); // use join
console.log(newEmotions); // return string