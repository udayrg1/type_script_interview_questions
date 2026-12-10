const values: number[] = [10, 20, 10, 30, 20, 40];
const unique_values: number[] = [];

for(const value of values){
    if(!unique_values.includes(value)){
        unique_values.push(value)
    }
}

console.log(unique_values);