const sentence: string = "The quick brown fox jumps over the lazy dog while the lazy dog watches the quick brown fox";
const words: string[] = sentence.split(" ");
const freq:{[key: string]: number} = {};

for(const word of words){
    freq[word] = (freq[word] || 0) + 1;
}

for(const word in freq){
    console.log(word +":"+ freq[word]);
}