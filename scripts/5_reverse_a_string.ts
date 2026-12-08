const user_input: string = "PRESIDENT";
let expected_result: string = "";

for(let i = user_input.length -1; i >= 0; i--){
    expected_result+=user_input[i];
}

console.log("Reversed_string: ", expected_result);