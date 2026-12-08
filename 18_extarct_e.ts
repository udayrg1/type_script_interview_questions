const input: string = "I an seniro autiomation engineer";
const target: string = "e";
let e_alone: string = "";

for(let char of input.toLowerCase()){
    if(char === target){
        e_alone+=char;
    }
}

console.log(e_alone);