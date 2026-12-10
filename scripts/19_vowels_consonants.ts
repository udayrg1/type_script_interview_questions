const input: string = "Uday Kumar Ramagiri";
const vowels: string = "aeiou";
let vowels_in_input:string = "";
let vowels_in_input_count:number = 0;
let consonants_in_input:string = "";
let consonants_in_input_count:number = 0;

for(const char of input.toLowerCase()){
  if(char >= "a" && char <= "z" && vowels.includes(char)){
  vowels_in_input_count++;
  vowels_in_input += char;
  }
}

for(const char of input.toLowerCase()){
  if(char >= "a" && char <= "z" && !vowels.includes(char)){
  consonants_in_input_count++;
  consonants_in_input += char;
  }
}

console.log(vowels_in_input_count);
console.log(vowels_in_input);
console.log(consonants_in_input_count);
console.log(consonants_in_input);