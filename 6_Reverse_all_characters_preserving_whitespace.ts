const input_data: string = "  PRIME      MINISTER                  ";
let expected_output: string = "";


for(let i = input_data.length -1; i >= 0; i--){
    expected_output+=input_data[i];
}

console.log(JSON.stringify(expected_output));