const input: string = "Quality matters in software development because quality improves customer satisfaction and software quality builds customer trust"
const words:string[] = input.toLowerCase().split(" ");
const frequency: {[key: string]: number} = {};


for(const word of words){
    frequency[word] = (frequency[word] || 0) + 1;
}

for(const word in frequency){
    console.log(word +":"+ frequency[word]);
}