function lengthoflargesubstring(input: string): number{

    // Starting index of the current valid substring.
    // When a duplicate is found inside the window,
    // move left to the previous occurrence's index + 1.
    let left = 0;
    let maxLength = 0    //--> we have to find this only

    const charMap = new Map<string, number>(); //created a charMap var to store each char along with its index

    //iterate over the input string
    for(let right = 0; right < input.length; right++){

        //storing each element in char whenever right loop iterates over input string
        const char = input[right]!;

        //charMap.has(char) - here we are checking whether char is already there in charMap, if yes
        //charMap.get(char)! - get the already stored char index and check whether it is >= left
        if(charMap.has(char) && charMap.get(char)! >= left)//if it is > what will happen || if it is = what will happen most if the time confusion ---(1)
        { 
            left = charMap.get(char)! + 1;  // it means incrementing the left by + 1 so left = 0 becomes left = 1
        }
        // Store the current character and its latest index in the Map.
        // If the character already exists, update its old index with the current index. 
        charMap.set(char, right);   //explain it  ---(2)

        // Calculate the current valid window length.
        // Compare it with maxLength and keep the larger value.
        maxLength = Math.max(maxLength, right - left + 1);//explain it ---(3)
    }
    return maxLength;
}

console.log(lengthoflargesubstring("abcdbdacdbaac"))

/* (1) Case A: Previous index is greater than left (>)

Input: "abcb"

When we reach the second b:
- Previous b index = 1
- left = 0
- 1 > 0 is true.
The previous b is inside the current window.

We move:
left = 1 + 1; // 2


New window: "cb"

Case B: Previous index is equal to left (=)

Input: "abcda"

When we reach the second a:
- Previous a index = 0
- left = 0
- 0 === 0 is true.
The previous a is exactly at the beginning of our current window.

We move:
left = 0 + 1; // 1


New window: "bcda"

Remember: Both cases mean the previous character is inside the current window. That's why we use >=. 

----------------------------------------------------------------------------------------------------

(2) Understanding charMap.set(char, right)
Your code:
charMap.set(char, right);


Add this comment:
// Store the current character and its latest index in the Map.
// If the character already exists, update its old index with the current index.


Example:

Suppose we process "abca".

Before processing the last a:
charMap = {
    a: 0,
    b: 1,
    c: 2
}


We encounter a at index 3.

After executing:
charMap.set(char, right);


The map becomes:
charMap = {
    a: 3,
    b: 1,
    c: 2
}


Notice that a changed from index 0 to index 3.

Why? Because we always want to remember the latest occurrence of each character.


(3) 
*/