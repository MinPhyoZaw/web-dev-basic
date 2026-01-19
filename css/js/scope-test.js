function canVote(age){
    if(age >= 18){
        return "You can vote";
    }else{
        return "you can't vote";
    }
}

console.log(canVote(20));


function isPositive(number){
    if(number > 0){
        return " number is positive..."; 
    } else if(number < 0){
        return "number is negative...." 
    } else{
        return "number is Zero ..."
    }
}

console.log(isPositive(0));

function isEven(number){
    if(number % 2 == 0){
        return "number is even number";
    }else{
        return "number is odd number";
    }
}

console.log(isEven(41));


function goDirection(direction){
    if(direction == "west"){
        return "You are going to west";
    }else if(direction == "east"){
        return "going to east";
    }else if(direction == "north"){
        return "going to north..";
    } else{
        return "find treasure";
    }
}

console.log(goDirection("south")) ;