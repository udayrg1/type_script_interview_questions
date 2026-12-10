const arr:  number[] = [89, 13, 56, 99, 109, 267];
const uniqueArr = [...new Set(arr)];

uniqueArr.sort((a,b) => b - a);
console.log("Second largest:", uniqueArr[1]);