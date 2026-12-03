const word: string = "SOMEONE";
let last_non_repeating_char: string = "";

for(let i = word.length - 1; i >= 0; i--){


    let count: number = 0;
    for(let j = 0; j < word.length; j++){
        if(word[i] === word[j])
        count++;
    }


    if(count === 1){
        last_non_repeating_char = word[i]!;
        break;
    }
}

console.log("Last Non repeating character is: ", last_non_repeating_char);