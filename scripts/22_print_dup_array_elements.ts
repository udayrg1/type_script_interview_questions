const values: number[] = [10, 20, 10, 30, 20, 40];
let seen: number[] = [];
let dup_elements: number[] = [];

for(let value of values){
    if(seen.includes(value)){
        if(!dup_elements.includes(value)){
            dup_elements.push(value);
        }
    } else {
        seen.push(value);
    }    
}

console.log("Duplicate Elements: ", dup_elements);