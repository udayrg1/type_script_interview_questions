const input: string = "yu1wejyfgueyg4YEURVFJHBDJbj3";
let digits: string = "";

for(const char of input){
    if(char >= "0" && char <= "9"){
        digits+= char;
    }
}

console.log(digits);