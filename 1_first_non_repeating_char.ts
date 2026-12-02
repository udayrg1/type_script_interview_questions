const input: string = "SWISS";
let output: string = "";

for(let i = 0; i < input.length; i++){


    let count: number = 0;
    for(let j = 0; j < input.length; j++){
        if(input[i] === input[j])
            count++;
    }

    if(count === 1){
        output = input[i]!
        break;
    }
}

console.log(output)