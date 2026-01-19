let number = [2,4,6,8,10];
let result =number.find(function(n){
    return n > 2;
})

console.log(result);

let student = [
    {
    id : 1,
    name : "Shelly",
}
,
{
    id : 2,
    name : "Alice",
}
,
{
    id : 3,
    name : "Aung Aung",
}]

let stdById = student.find(function(std){
    return std.id == 2;
})

console.log (stdById);

let student2 = [
    {
    id : 1,
    name : "Shelly",
    gender : "female",
}
,
{
    id : 2,
    name : "Alice",
    gender : "female",
}
,
{
    id : 3,
    name : "Aung Aung",
    gender : "male",
},
{
    id : 4,
    name : "Suzi",
    gender : "female",
}]

let byGender =student2.find(function(std){
    return std.gender == "female";
})

console.log(byGender);