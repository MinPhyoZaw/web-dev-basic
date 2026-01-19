let flips = 0;
let isHead = false;

while(!isHead){
    flips++; 
    isHead = Math.random() < 0.5 ;
}

console.log(`It took ${flips} to get heads`);