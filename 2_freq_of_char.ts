const input_data: string = "INDEPENDENCE";
const freq_char: {[key: string]: number} = {};

for(const character of input_data){
    freq_char[character] = (freq_char[character] || 0) + 1;
}

for(const character in freq_char){
    console.log(character +":"+ freq_char[character]);
}