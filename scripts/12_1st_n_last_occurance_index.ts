const input: string = "banana";
const target: string = "a";

let first_char_occurance: number = -1;
let last_char_occurance: number = -1;    // -1 indicates that the character has not been found yet.

for(let i = 0; i < input.length; i++){ // Iterate through the input string to find all occurrences of the target character.
    if(input[i] === target){ // Check whether the current character matches the target character.

        if(first_char_occurance === -1){ // Check whether the first occurrence has not been identified yet.
            first_char_occurance = i; // Store the first occurrence index. This value will not change afterward.
        }
    last_char_occurance = i // Update the last occurrence index every time the target character is found.
    }                       // After the loop finishes, this will contain the last occurrence index.     
}

console.log("First char index: ", first_char_occurance);
console.log("Last char index: ", last_char_occurance);