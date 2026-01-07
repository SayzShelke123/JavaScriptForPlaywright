console.log("=== FINDING HIGHEST AND LOWEST ===\n");

let scores = [85, 92, 78, 95, 88, 73, 90, 43, 105, 7];

let highest = scores[0];
let lowest = scores[0];

 for(let i=0; i<scores.length;i++)  
{
    if(scores[i]>highest) {  
    highest=scores[i];  }

    if(scores[i]<lowest) {  
    lowest=scores[i];  }
}

console.log("Results:");
console.log(` Highest:  ${highest}`);
console.log(`  Lowest:  ${lowest}`);


 for(let score of scores)  
{
    if(score>highest) {  
    highest=score;  }

    if(score<lowest) {  
    lowest=score;  }
}

console.log("Results:");
console.log(` Highest:  ${highest}`);
console.log(`  Lowest:  ${lowest}`);

