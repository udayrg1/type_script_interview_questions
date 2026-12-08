const input_sentence: string = "I am a Green Samurai Ranger from Ninja Strom";
const split_into_words: string[] = input_sentence.split(" ");

let reversed_sentence: string = "";

for(let i = split_into_words.length - 1; i >= 0; i--){
    reversed_sentence+=split_into_words[i] + " ";
}

console.log(reversed_sentence);