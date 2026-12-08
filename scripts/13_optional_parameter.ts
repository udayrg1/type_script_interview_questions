function personInfo(name: string, age?: number){
    if(age != null){
        return(`Hello all my name is ${name} and I'm ${age} years old`);
    } else {
        return(`Hello all my name is ${name}`);
    }
}

console.log(personInfo('Uday', 28));