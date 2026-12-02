const sentence: string = "I am an Automation Test Engineer";
const words: string[] = sentence.split(" "); 

let reversed_sentence: string = "";

for(let i = words.length - 1; i >= 0; i--){
    reversed_sentence += words[i] + " ";
}

console.log(reversed_sentence)