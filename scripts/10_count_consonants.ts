const input:string = "Test Engineer";
const vowels: string = "aeiou";

let consonant_count: number = 0;
for(const char of input.toLowerCase()){
    if(char >= "a" && char <= "z" && !vowels.includes(char))
        consonant_count++;
}
console.log(consonant_count)