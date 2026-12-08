function verifySameString(x: string, y:string){
    if(x.length !== y.length){
        return false
    }

    return(x+x).includes(y)
}

const testCase: [string, string][] = [
    ["ABCD", "ABCD"],
    ["ABCD", "DABC"],
    ["ABCD", "CDAB"],
    ["ABCD", "ACBD"],
    ["UDAY", "SOON"]
]

for(const[x,y] of testCase){
    console.log(`${x}, ${y} => ${verifySameString(x,y)}`)
}
