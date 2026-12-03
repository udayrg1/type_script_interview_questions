const word: string = "RAMARAO";
let non_repeat_char: string = "";

for(let i = 0; i < word.length; i++){

    let count: number = 0;
    for(let j = 0; j < word.length; j++){
        if(word[i] === word[j])
            count++;
    }

    if(count === 1){
        non_repeat_char = word[i]!;
        break;
    }
}

console.log("First non repeating character: ", non_repeat_char);