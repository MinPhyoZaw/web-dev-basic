let heads = 0;
let tails = 0;
let x;

for( x = 1 ; x < 11 ; x++){
    if(Math.random() < 0.5){
        tails++;
    }
    else{
        heads++;
    }
}



console.log(`number of heads ${heads} `); 
console.log('number of Tails' , tails);