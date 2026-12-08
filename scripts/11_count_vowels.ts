const input: string = "Test Automation Lead";
const vowels: string = "aeiou";

let vowels_count: number = 0;
for(const char of input.toLowerCase()){
    if(char >= "a" && char <= "z" && vowels.includes(char)){
        vowels_count++;
    }
}
console.log(vowels_count);