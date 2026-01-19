const student1 = {
    name : "Alice",
    age : 20,
    major : "Computer Science",
    address: {
        city : "Yangon",
        township :"Sanchaung", 
    },
    sayGreeting: function(){  //function name as key
        return "Hello Alice";
    }

}

console.log(student1);
console.log(student1.name);
console.log(student1.age);

student1.age = 25; // update object property
console.log(student1.age);

delete student1.major;
console.log(student1);
console.log(student1.address.township)
student1.address.township = "Hlaing";
console.log(student1.address.township)
console.log(student1.sayGreeting());