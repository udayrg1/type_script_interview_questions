function voteEligibilityCheck(age: number): boolean{
    return age >= 18;
}

console.log(voteEligibilityCheck(17));