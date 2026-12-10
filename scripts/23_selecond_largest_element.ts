const arr:  number[] = [89, 13, 56, 99, 109, 267];

let largest: number = arr[0]!;
let second_largest: number = - Infinity;

for(let i = 1; i < arr.length; i++){
    if(arr[i]! > largest){
        second_largest = largest
        largest = arr[i]!
    } else if (arr[i]! > second_largest && arr[i] !== largest){
        second_largest = arr[i]!
    }
} 

if(second_largest === - Infinity){
    console.log("Second-largest distinct number does not exist");
} else {
    console.log("Second-largest number:", second_largest);
}