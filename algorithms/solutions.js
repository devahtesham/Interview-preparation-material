/*
BINARY Search:-
    set the start and end values to start execution in loop, then calculate mid point, then check if the target element smaller than mid index array value,
    shrink the array by adjustify end value, if mid index array value is greater than mid then srink the array by adjusting start. and repeat the same process while start<=end is true
    - works on divide and conquer approach
    - array must be sorted 
    - calculated mid then shrink start or end values
*/
const binarySearch = (array, target) => {
    let start = 0;
    let end = array.length - 1;

    while (start <= end) {
        let mid = Math.floor((start + end) / 2);

        if (target === array[mid]) {
            return true
        } else if (target < array[mid]) {
            end = mid - 1
        } else {
            start = mid + 1
        }
    }
    return -1
}

// let ans = binarySearch([10,20,30,40,50,60,70,80,90],70)    // here i assume array is sorted
// console.log(ans)

// ============================ ===================== ========================
/*
QUICK Sort:- 
    let assume one number randomly named as pivot, break array into two halves such that elements less than pivot in a separate array and same as for right one,
    again calculate pivot and break array again into sub half array simultaneously on both the parent array using recursion. stop this recursion until one or no elenment in an array
 
    - works on divide and conquer approach
    - fastest and efficient sorting algorithm
    - calculate pivot, assuming number to divide array into two halves
    - repeat the same process of asuming pivot and dividing arrays into two sub halfves using recursion until the array would be sorted
*/

const quickSort = (array) => {
    if (array.length <= 1) {
        return array
    }
    let pivot = array[Math.floor(Math.random() * array.length)];

    let left = []
    let right = []


    array.forEach((element) => {
        if (element < pivot) {
            left.push(element)
        } else if (element > pivot) {
            right.push(element)
        }

        // if element is pivot, so we ignore this because it has already sorted. 
    })
    return [...quickSort(left), pivot, ...quickSort(right)]
}

// let unsortedArray = [10, 40, 30, 20, 50, 70, 90, 80, 60]
// let sortedArray = quickSort(unsortedArray);
// console.log('sortedArray', sortedArray)
// console.log('unsortedArray', unsortedArray)

/*
BUBBLE Sort:- 
    - check the first two digits, if they are not in correct order then they will be swap
    - inner loop run j < arr.length - 1 - i due to optimiziation . because on every iteration of outer loop the largest element already got sorted 
*/
function BubbleSort(array) {

    for (let i = 0; i <= array.length - 1; i++) {
        for (let j = 0; j <= array.length - 1 - i; j++) {
            if (array[j] > array[j + 1]) {
                let temp;
                temp = array[j]
                array[j] = array[j + 1]
                array[j + 1] = temp
            }
        }
    }
    return array

}
// console.log(BubbleSort([1, 3, 7, 5, 8, 2, 6, 4, 10, 9]));



// ========================== ========================== =========================
/*
PHONE NUMBER LETTER COMBINATION PROBLEM

// INPUT:- 23
// OUTPUT:- [ad,ae,af,bd,be,bf,cd,ce,cf]

*/


const showCombinations = (digits) => {
    if (digits.length === 0) {
        return []
    }

    // START: if i want not to return empty array if the digits include 0 or 1 with combination of 2-9 number, only gives the valid number combination for eg:- "20" , in this case only combination 2 will be return
    if (digits.includes('0')) {
        digits = digits.replace('0', '')
    }

    if (digits.includes('1')) {
        digits = digits.replace('1', '')
    }
    // END: if i want not to return empty array if the digits include 0 or 1 with combination of 2-9 number, only gives the valid number combination for eg:- "20" , in this case only combination 2 will be return


    let dictionary = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz",
    }

    let finalCombination = ['']

    for (let digit of digits) {
        let letters = dictionary[digit];
        if (!letters) {
            return []
        }
        let updatedCombination = [];

        for (let combination of finalCombination) {
            for (let letter of letters) {
                updatedCombination.push(combination + letter)
            }
            finalCombination = updatedCombination
        }

    }

    return finalCombination

}


// Example usage:
// const result = showCombinations('23');
// console.log(result);

// ================================ ========================== ======================

/*
ANAGRAM:- a words that made by rearranging the alphabaets from another words and have diff meaning like (

    silent ---> listen , 
    Earth  ---> Heart
    
)
FIND ANAGRAM OR NOT:
    - the trick is sort and compare
*/

const isAnagram = (str1, str2) => {
    if (str1.length !== str2.length) {
        return false
    }

    str1 = str1.split('').sort();
    str2 = str2.split('').sort();

    // we can't compare arrays directly as they are reference types,so another way of converting these into strings and then compare
    if (str1.toString() !== str2.toString()) {
        return false
    }
    return true


}
// let ans = isAnagram('a gentleman','elegant man');
// if (ans){
//     console.log('ANAGRAM DONE')
// }else{
//     console.log('NOT ANAGRAM')

// }

// =========================== ============================= ==========================
/*
HASHMAP:
    - technique of mapping data ina key-value pair
    - useful of checking occurenece, unique elements
*/
// Q) check the occurrence of elements in an array
let nums = [1, 2, 3, 2, 1, 3, 4, 4, 5, 1, 1];
// let newArray = new Set(nums)
let myObj = {};
let unique = []

nums.forEach(element => {
    if (!myObj[element]) {
        myObj[element] = 1
        // unique.push(element)
    } else {
        myObj[element]++
    }
})

// console.log(myObj)
// check whose values are unique 
for (let key in hashMapObj) {
    if (hashMapObj[key] === 1) {
        // console.log(key);
    }
}

// check which values are duplicate
// for (let key in hashMapObj) {
//     if (hashMapObj[key] !== 1) {
//         // console.log(key);
//     }
// }
// console.log(pairs)


// ======================== ================================ ==========================
/*
SOCKS PROBLEM: FIND NUMBER OF PAIRS OF SOCKS;
https://www.hackerrank.com/challenges/sock-merchant/problem

*/
function calculateMatchingPair() {
    let socksColoursPile = [10, 20, 20, 10, 10, 30, 50, 10, 20];

    let hashMap = {}

    socksColoursPile.forEach((num) => {
        if (hashMap[num] === undefined) {
            hashMap[num] = 1
        } else {
            hashMap[num]++
        }
    })

    let resultant = []

    for (key in hashMap) {
        resultant.push(Math.floor(hashMap[key] / 2))
    }


    return resultant.reduce((total, curr) => {
        return total + curr
    }, 0)
}

const ans = calculateMatchingPair()
console.log('[ans]', ans)

// ============================ ================ =========================
/*
FIBONACCI SERIES:- 
    - sum of left two values to get the right one for eg:- 0, 1, 1, 2, 3, 5, 8, 13, 21 ...
*/

const printFibonacciSeries = (totalValues) => {
    let n1 = 0;
    let n2 = 1;
    let nextTerm;
    for (let i = 0; i < totalValues; i++) {
        // console.log(n1)
        nextTerm = n1 + n2
        n1 = n2
        n2 = nextTerm;
    }
}
printFibonacciSeries(4)

// ============================= =================== ======================

/*
SUM OF SERIES 
    - sum of the upto n terms
*/
const sumOfSeries = (n) => {
    let sum = 0;
    for (let i = 0; i <= n; i++) {
        sum += i
    }
    return sum

}
// let ans = sumOfSeries(10);
// console.log('ans:- ',ans)

/*
    FACTORIAL:-
        - using iterative approach'
        - using recursion
*/

const factorial = (n) => {


    // Approach 1:-
    // let factorial = 1;
    // for(let i = 1; i<=n; i++){
    //     factorial*=i
    // }
    // return factorial

    // Approach 2:- 
    if (n == 0) {
        return 1
    } else {
        return n * factorial(n - 1)
    }
}

// let ans = factorial(5);
// console.log(ans)

/*
FIND UNIQUE ELEMENTS IN ARRAY/REMOVE DUPLICATES IN AN ARRAY
    - to find unique elements in an array, hash map approach is best
*/

const findUniqueElements = (array) => {
    let numMapObj = {};
    let unique = [];

    array.forEach((num) => {
        if (!numMapObj[num]) {
            numMapObj[num] = 1
        } else {
            numMapObj[num]++
        }
    })

    for (let key in numMapObj) {

        // for getting elements that are unique(present only one time)
        if (numMapObj[key] < 2) {
            unique.push(numMapObj[key])
        }
        // unique.push(key)            // for the array after removing duplications as Set() does

    }
    // console.log(unique)

}


// findUniqueElements([1,3,2,1,2,2,5,6,5])

/*
PALINDROME CHECKER:
*/

const palindromeChecker = (inputStr) => {
    let customInputStr = "";
    for (let i = inputStr.length - 1; i >= 0; i--) {
        customInputStr += inputStr[i]
    }

    return inputStr === customInputStr

}
// let ans = palindromeChecker("civic");
// console.log(ans)

/*
PROBLEM:-
    Print numbers from 1 to N, 
    but for multiples of 3, print "Fizz,"
    for multiples of 5, print "Buzz," 
    and for multiples of both 3 and 5, print "FizzBuzz.
*/

const printFizzBuzz = (n) => {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0) {
            console.log("Fizz")
        } else if (i % 5 === 0) {
            console.log("Buzz")
        } else {
            console.log(i)
        }
    }

}
// printFizzBuzz(10)

/*
PROBLEM:- 
    - Given an array of integers,find two numbers such that they add up to a specific target
*/


const getTwoSum = () => {
    const target = 14;
    const arr = [10, 2, 3, 8, 6];

    // APPROACH:01 brute force approach (not optimized) (n^2 time complexity)
    // for (let i = 0; i < arr.length; i++) {
    //     for (let j = 0; j < arr.length; j++) {
    //         if(arr[i] + arr[j] === target){
    //             console.log("present");
    //             return [i,j]  
    //         }
    //     }
    // }


    /*
    APPROACH: 02 using hashmap, first we check what number we required that add upto arr[i] that gets the target num like arr[i] + ? = target.
    so, to do this, i subtract arr[i] from target and then check if the resultant value is present in a hashmap or not, if it is not present (ideally first time)
    so we set this array value : index in the hashmap. If it is present so we return the arr[i] value index and the index from the hashmap. By storing value in a hashmap we can optimize this from n^2 to n complexity. 
    */
    for (let i = 0; i < arr.length; i++) {
        let secondVal = target - arr[i]

        if (hashMap[secondVal] === undefined) {
            hashMap[arr[i]] = i
        } else {
            return [hashMap[secondVal], i]
        }
    }


}
// console.log(getTwoSum());

// let ans = getTwoSum([2, 7, 11, 15], 26)
// console.log('ans',ans)

/*
PROBLEM:- 
    - word break/string decomposition. In this type of problem, you are given a string and a set of substrings, and you need to determine if the string can be segmented into a sequence of one or more of the given substrings. (Dynamic programming problem)

    - input: "baseball",[a,b,c,a,ba,base,bal, ball]
*/

function wordBreak(str, wordDict) {
    const words = new Set(wordDict);

    const dp = new Array(str.length + 1).fill(false);

    dp[0] = true;

    for (let i = 1; i <= str.length; i++) {

        for (let j = 0; j < i; j++) {

            const word = str.substring(j, i);

            if (dp[j] && words.has(word)) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[str.length];
}
const segments = wordBreak("baseball", ['a', 'b', 'c', 'a', 'ba', 'base', 'bal', 'ball'])
// console.log('[segments]',segments);


/*
PROBLEM:- 
    we have an array , which need to be reverse but not using any built in method(such as reverse) or not by taking any temporary variable
    - remember one thing, when we dont allow to store value anywhere(just lime in this case we dont allow to take a temop variable to store value), we must use two pointer approach.
    - we set the start(arr[start_element]) and end (arr[last_element]), and move the start to the end and end to the start.
*/

const reverseArr = () => {
    let array = [15, 10, 6, 4, 3, 1];

    let start = 0;
    let end = array.length - 1

    while (start < end) {
        [array[end], array[start]] = [array[start], array[end]]

        start++
        end--
    }

    return array
}

console.log(reverseArr());

/*
    Given a string, reverse the string and return the reversed string.
    Input:"hello"
    Output:"olleh"
*/

const myFunc = (str) => {
    const array = str.split("");

    let start = 0;
    let end = array.length - 1;

    while (start < end) {
        [array[start], array[end]] = [array[end], array[start]];

        start++;
        end--;
    }

    return array.join("");
};

/*
    Given two numeric variables, swap their values without using a third variable.
    Input:
        a = 10
        b = 20

    Output:
        a = 20
        b = 10
*/

const myFunc1 = (a, b) => {
    a = a + b;
    b = a - b;
    a = a - b;

    return [a, b];
};

console.log(myFunc1(10, 20));
// [20, 10]


/*
    Given a number, determine whether it is an integer or a floating-point number.
    Input:
       10.5
       10

    Output:
        "float"
       "integer"
*/


const isFloat = (num) => {
    // return num.toString().split('').includes(".")

    return Number.isInteger(num) ? "Integer" : "Float"
}
const ans1 = isFloat(10.5)  // "float"
console.log(ans1)


/*
    Given an integer, determine whether it is a prime number.
    Input:
       17
       15

    Output:
        Prime
        Not Prime
*/


const isPrime = (num) => {
    
    if(num < 2){
        return "Not Prime"
    }

    for (let i = 2; i <= num / 2; i++) {
        if(num % i === 0){
            return "Not Prime"
        }
    }

    return "Prime"

}
// const ans = isPrime(17)
// console.log(ans)


/*
    Given an array of numbers, move all zeros to the end while maintaining the relative order of the non-zero elements.
    Input:
       [0, 1, 0, 3, 12]

    Output:
        [1, 3, 12, 0, 0]
*/

const moveZeroEnd = () => {
    const array = [0, 1, 0, 3, 12]

    for (let i = 0; i < array.length; i++){
        for(let j = 0; j < array.length - 1 - i; j++){
            if(array[j] === 0 && array[j+1] > 0){
                let temp
                temp = array[j]
                array[j] = array[j+1]
                array[j+1] = temp
            }
        }
    }

    return array

}
// const ans = moveZeroEnd()
// console.log(ans)



/*
    Given an array of integers, rearrange it so that all odd numbers appear before all even numbers.
    The relative order of the odd numbers and the relative order of the even numbers must remain unchanged.
    
    Input:
       [2, 5, 8, 1, 4, 7, 6]

    Output:
        [5, 1, 7, 2, 8, 4, 6]
*/


const oddEvenArrangement = () => {
    const array =   

    // --------- APPROACH : 01 (when you are not allowed to take new arrays, then you would go with bubble sort)

    // for (let i = 0; i < array.length; i++) {
    //     for (j = 0; j < array.length -1 - i; j++) {
    //         if (array[j] % 2 === 0 && array[j + 1] % 2 !== 0) {
    //             let temp
    //             temp = array[j]
    //             array[j] = array[j + 1]
    //             array[j + 1] = temp
    //         }

    //     }
    // }
    // return array

    let odd = []
    let even = []

    array.forEach((num) => {
        if (num % 2 === 0) {
            even.push(num)
        }else{
            odd.push(num)
        }
    })

    return [...odd,...even]


    // --------- APPROACH : 02
}
// [5, 1, 7, 2, 8, 4, 6]
// const ans = oddEvenArrangement()
// console.log('[ans]', ans)


/*
    First Non-Repeating Character

    Given a string, find the first character that occurs exactly once.
    If no such character exists, return null.
    
    Input:
       "swiss"
       "aabbcc"

    Output:
        "w"
        null
*/

const getFirstNonRepeatingChar = (str) => {
    const hashMap = {}

    for (let i = 0; i < str.length; i++){
        if(hashMap[str[i]] === undefined){
            hashMap[str[i]] = 1
        }else{
            hashMap[str[i]]++
        }
    }

    for(let key in hashMap){
        if(hashMap[key] === 1){
            return key
        }
    }

    return null
}

// const ans = getFirstNonRepeatingChar("swiss")
// console.log('[ans]', ans)


/*
    Flatten Array

    Given a nested array containing numbers and other arrays, flatten it into a single-level array.
    
    Input:
      [1, [2, 3], [4, [5, 6]]]

    Output:
        [1, 2, 3, 4, 5, 6]
*/

const flatArray = (array) => {
    const result = []

    for (let i = 0; i < array.length; i++){

        if(Array.isArray(array[i])){
            result.push(...flatArray(array[i]))
        }else{
            result.push(array[i])
        }
    }

    return result
}

// const ans = flatArray([1, [2, 3], [4, [5, 6]]])
// console.log('[ans]', ans)


/*
    Valid Parentheses

    Given a string containing (), {}, and [], determine whether the brackets are valid.
    A valid string must have correctly matched and correctly ordered opening and closing brackets.
    
    Input:
      "()()"
      "())"

    Output:
       true
       false
*/

const validParenthesis = (str) => {
    const stack = []
    for (let i = 0; i < str.length; i++){
        if(str[i] === "("){
            stack.push(str[i])
        }else if(str[i] === ")"){
            if(stack.length === 0){
                return false
            }

            stack.pop()
        }
    }

    return stack.length === 0



}

// const ans = validParenthesis("(())")
// console.log('[ans]', ans)


/*
    Longest Substring Without Repeating Characters OR Sliding Window + Set technique.

    Given a string, find the length of the longest substring that contains no repeated characters.
    
    Input:
        "abcabcbb"
        "bbbbb"
        "pwwkew"

    Output:
       3
       1
       3

    ----------------------------------------------
       CORE IDEA:- 

        left                 right
            ↓                      ↓
            p  w  w  k  e  w

        For "pwwkew":

        step:01
            p
            Set = {p}
            length = 1

        step:02
            pw
            Set = {p, w}
            length = 2

        step:03
            p w w
                ↑
                duplicate

        w already exists in the Set.
        So we move left forward and remove characters until the duplicate is gone.
        Remove p:

        Set = {w,w}
        left → index 1

        But w is still present, so remove the old w:
        et = {w}
        left → index 1

        Step 4
        Add k:
        Set = {w, k}

        Step 5
        Add e:
        Set = {w, k, e}

        Step 6
        Another w appears:
        Remove from the left:
        Now the wondow Set ={k e w}

*/

const longestSubStr = (str) => {
    let left = 0
    let maxLength = 0
    let window = new Set()

    for (let right = 0; right < str.length; right++) {
        while (window.has(str[right])) {
            window.delete(str[left])
            left++
        }

        window.add(str[right])
        maxLength = Math.max(maxLength, right - left + 1)
    }

    return maxLength

}

// const ans = longestSubStr("pwwkew")
// console.log('[ans]', ans)


/*
    longest contiguous valid parentheses substring.

    Given a string containing only ( and ), find the length of the longest contiguous substring containing valid parentheses.
    
    Input:
      "(()"
      ")()())"

    Output:
        2
        4

    CORE IDEA:- 
    - if we want contigous substring length of parenthesis (not just tell the parenthesis is valid or not ) , we will store the index of input parenthesis string instead of actual character . we take -1 in stack as a reference point . After pop() for eg in case of ")()"  array will be empty at first so at that point we can store the index to create a new reference point 
*/

const longestValidParenthesisSubstr = (str) => {
    const stack = [-1]
    let maxLength = 0

    for (let i = 0; i < str.length; i++) {
        if (str[i] === '(') {
            stack.push(i)
        } else {
            stack.pop()

            if(stack.length === 0){
                stack.push(i)
            }else{
                const currentLength = i - stack[stack.length -1]
                maxLength = Math.max(maxLength, currentLength)
            }
        }
    }

    return maxLength

}

// const ans = longestValidParenthesisSubstr("()(()")
// console.log('[ans]', ans)




/*
    Find the Intersection of Two Arrays
    Write a JavaScript program to find the intersection of two arrays (elements that are common in both arrays) without using built-in functions like filter or includes.
    Input Example:
    arr1 = [1, 2, 2, 3, 4]
    arr2 = [2, 3, 5]
    Expected Output:
    [2, 3]
*/


const getIntersectedItems = () => {
    const arr1 = [1, 2, 2, 3, 4]
    const arr2 = [2, 3, 5,3]

    const resultant = []

    const hashMap = {}

    for(const num of arr1){
        hashMap[num] = true
    }


    for (let i = 0; i < arr2.length; i++){
        if(hashMap[arr2[i]] && resultant.indexOf(arr2[i]) === -1){
            resultant.push(arr2[i])
        }
    }


    return resultant

}

// const ans = getIntersectedItems()
// console.log('[ans]', ans)


/*
    Rearrange Array in Alternating Positive and Negative Numbers
    Write a JavaScript program to rearrange an array such that positive and negative numbers alternate, maintaining their relative order. If either positive or negative numbers are fewer, they should appear at the end.
    Input Example:
    arr = [1, 2, -1, -2, -3, 3]
    Expected Output:
    [1, -1, 2, -2, 3, -3]
*/



const displayAlternate = () => {

    // [1, -1, 2, -2, 3, -3]
    const arr = [1, 2, 4, -1, -2, -3, 3]
    const positive = []
    const negative = []
    const final = []

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            negative.push(arr[i])
        } else {
            positive.push(arr[i])
        }
    }

    let i = 0
    let j = 0

    while (i < positive.length && j < negative.length) {
        final.push(positive[i])
        final.push(negative[j])

        i++
        j++
    }

    // for remaining positive 

    while (i < positive.length) {
        final.push(positive[i])
        i++
    }


    // for remaining negative 

    while (j < negative.length) {
        final.push(negative[j])
        j++
    }

    return final
}

console.log(displayAlternate())



/* 
    Find the First Non-Repeating Element
    Write a JavaScript program to find the first element in an array that does not repeat.
    Input Example:
    arr = [4, 5, 1, 2, 0, 4, 1, 2]
    Expected Output:
    5

*/

const firstNonRepeatChar = () => {
    const arr = [4, 5, 1, 2, 0, 4, 1, 2]
    const hashMap = {}

    for (let i = 0; i < arr.length; i++) {
        if (hashMap[arr[i]] === undefined) {
            hashMap[arr[i]] = 1
        } else {
            hashMap[arr[i]]++
        }
    }

    for(num of arr){
        if(hashMap[num] === 1){
            return num
        }
    }

}

console.log(firstNonRepeatChar())



/* 
   Partition Array Around a Pivot
    Write a JavaScript program to partition an array around a pivot such that all elements smaller than the pivot appear before it, and all elements greater than or equal to the pivot appear after it.
    Input Example:
    arr = [9, 12, 3, 5, 14, 10, 10]
    pivot = 10
    Expected Output:
    [9, 3, 5, 10, 10, 12, 14]

*/

const structureArray = () => {
    const arr = [9, 12, 3, 5, 14, 10, 10]
    const pivot = 10
    const left = []
    const middle = []
    const right = []

    arr.forEach((num) => {
        if (num < pivot) {
            left.push(num)
        } else if(num === pivot) {
            middle.push(pivot)
        }else{
            right.push(num)
        }
    })

    return [...left, ...middle, ...right]
}

console.log(structureArray())


/* 
   Find the Largest Element in an Array
    Write a JavaScript program to find the largest element in an array.
    Input Example:
    arr = [1, 3, 7, 0, 5]
    Expected Output: 7

*/

const largestElement = () => {
    const arr = [1, 3, 7, 0, 5,20 ]
    let largest = arr[0]

    for (let i = 0; i < arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i]
        }
    }

    return largest                            


}

console.log(largestElement())

/* 
   Find the Second Largest Element in an Array
    Write a JavaScript program to find the second largest element in an array.
    Input Example:
    arr = [1, 3, 7, 0, 5]
    Expected Output: 5

    arr= [20, 5, 15, 10]
    Expected Output: 15


*/
const secondLargestElement = () => {
    const arr = [20, 5, 15, 10]
    let largest = arr[0]
    let secondLargest = arr[1]


    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondLargest = largest
            largest = arr[i]
        }else if(arr[i] > secondLargest){
            secondLargest = arr[i]
            
        }
    }

    return secondLargest


}

console.log(secondLargestElement())


/*

Find the Kth Largest Element
Write a JavaScript program to find the Kth largest element in an array.
Input Example:
arr = [7, 10, 4, 3, 20, 15]
k = 4

Output: 7

*/

const kLargestElement = () => {
    const arr = [7, 10, 4, 3, 20, 15]
    const k = 4

    arr.sort((a,b)=>b-a)

    return arr[k-1]
}

console.log(kLargestElement())


/*
    Merge Two Sorted Arrays in Sorted Order
    Write a JavaScript program to merge two sorted arrays into one sorted array without using any built-in functions.
    Input Example:
    arr1 = [1, 3, 5]
    arr2 = [2, 4, 6]
    Expected Output:
    [1, 2, 3, 4, 5, 6]

*/

const mergeSortedArray = () => {
    const arr1 = [1, 3, 5]
    const arr2 = [2, 4, 6]
    const final = []

    let i = 0;
    let j = 0

    while (i < arr1.length && j < arr2.length){
        final.push(arr1[i])
        final.push(arr2[j])

        i++
        j++
    }

    return final

}

console.log(mergeSortedArray())


/*
    Find Missing Number in an Array
    Write a JavaScript program to find the missing number in an array containing n distinct integers from 1 to n + 1.
    Input Example:
    arr = [1, 2, 4, 6, 3, 7, 8]
    Expected Output:
    5

*/

const missingNum = () => {
    const arr = [1, 2, 4, 6, 3, 7, 8]
    let lookup = {}

    for(const num of arr ){
        lookup[num] = true
    }



    for (let i = 1; i <= arr.length + 1; i++) {
        if (!lookup[i]) {
            return i
        }
    }
}

console.log(missingNum())

/*

Rotate Array by K Steps 
Write a JavaScript program to rotate an array to the right by k steps without using any built-in functions. 
Input Example: 
arr = [1, 2, 3, 4, 5] 
k = 2

Output:-  [4, 5, 1, 2, 3]

*/

function rotateRightByK() {
    // rotate array right by k times 
    const arr = [1, 2, 3, 4, 5]
    const k = 2
    const resultant = []   // store k elements

    for (let i = arr.length - k; i < arr.length; i++) {
        resultant.push(arr[i])
    }

    for(let i = 0 ; i < arr.length -k ; i++){
        resultant.push(arr[i])
    }

    return resultant
}

console.log(rotateRightByK())

/*

Rotate Array by K Steps 
Write a JavaScript program to rotate an array to the left by k steps without using any built-in functions. 
Input Example: 
arr = [1, 2, 3, 4, 5] 
k = 2

Output:-  [3, 4, 5, 1, 2]

*/

function rotateLeftByK() {
    // rotate array left by k times 
    const arr = [1, 2, 3, 4, 5]
    const k = 2
    const resultant = []  // store elements other than k 

    for (let i = k; i < arr.length; i++) {
        resultant.push(arr[i])
    }

    for(let i = 0 ; i < k ; i++){
        resultant.push(arr[i])
    }

    return resultant
}

console.log(rotateLeftByK())

