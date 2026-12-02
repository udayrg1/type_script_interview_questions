const input: string = "SUCCESS";
let output: string = "";

for(let i = input.length - 1; i >= 0; i--){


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

console.log(output);