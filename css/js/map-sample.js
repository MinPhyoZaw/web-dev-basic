let number = [2,4,6,8,10,12,14,16,18,20];

let result = number.map(function(n){
    return n* 2 ;
})


let result2  = number.map(n => n * 2);

let user = [
    {
      name : "Alice",
      age :18,
    },
    {
        name : "Shelly",
        age :22,
    }
 ]


let user_name = user.map(n => n.name);
let age = user.map(a => a.age);


console.log(user_name);
console.log(age);