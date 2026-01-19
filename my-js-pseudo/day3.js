// START
// CREATE a list of students with their scores

// FIND the student with the highest score
// PRINT "Top student is [name] with score [score]"
// END

let students = [
    {
    name : "Alice",
    score : 40.6,
},
{
    name: "Shelly",
    score : 70.5,
},
{
    name : "Suzi",
    score : 33.3,
}
]

let highestSocre = students.find((s)=> s.score > 60);

console.log("Top Student is " + highestSocre.name + " with " + highestSocre.score);
