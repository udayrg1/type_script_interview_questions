const input: string = "  Playwright  Automation  ";
let reversed: string = "";

for(let i = input.length - 1; i >= 0; i--){
    reversed+=input[i];
}

console.log(JSON.stringify(reversed));