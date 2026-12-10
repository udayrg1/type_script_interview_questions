const input: string = "Uday Kumar Ramagiri";
const vowels: string = "aeiou";
let unique_vowels_in_input:string = "";
let unique_vowels_in_input_count:number = 0;
let unique_consonants_in_input:string = "";
let unique_consonants_in_input_count:number = 0;

for(const char of input.toLowerCase()){
  if(char >= "a" && char <= "z" && vowels.includes(char) && !unique_vowels_in_input.includes(char)){
  unique_vowels_in_input_count++;
  unique_vowels_in_input += char;
  }
}

for(const char of input.toLowerCase()){
  if(char >= "a" && char <= "z" && !vowels.includes(char) && !unique_consonants_in_input.includes(char)){
  unique_consonants_in_input_count++;
  unique_consonants_in_input += char;
  }
}

console.log(unique_vowels_in_input_count);
console.log(unique_vowels_in_input);
console.log(unique_consonants_in_input_count);
console.log(unique_consonants_in_input);