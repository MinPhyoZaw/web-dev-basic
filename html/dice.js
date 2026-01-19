let sixCount = 0 ;

for(let i = 1 ; i <=10; i++){
    let dice = Math.floor(Math.random() * 6) + 1;
    console.log(`roll dice: ${dice}`);

    if(dice === 6){
        sixCount++;
    }
}

console.log(sixCount);

