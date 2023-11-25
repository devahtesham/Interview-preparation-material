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
// let unique = []

nums.forEach(element => {
    if (!myObj[element]) {
        myObj[element] = 1
        // unique.push(element)
    } else {
        myObj[element]++
    }
})

console.log(myObj)
let pairs = 0
for (let key in myObj) {
    if (myObj[key] % 2 === 0) {
        pairs += 1
    }
}
// console.log(pairs)


// ======================== ================================ ==========================
/*
SOCKS PROBLEM: FIND NUMBER OF PAIRS OF SOCKS;

*/
let assumingSocks = [1, 2, 3, 2, 1, 3, 4, 4, 5, 1, 1];
// let newArray = new Set(nums)
let socksMappingObj = {};
// let unique = []

assumingSocks.forEach(element => {
    if (!socksMappingObj[element]) {
        socksMappingObj[element] = 1
        // unique.push(element)
    } else {
        socksMappingObj[element]++
    }
})

// console.log(socksMappingObj)
let socksPair = 0
for (let key in socksMappingObj) {
    if (socksMappingObj[key] % 2 === 0) {
        socksPair += 1
    }
}
// console.log(socksPair)

// ============================ ================ =========================
/*
FIBONACCI SERIES:- 
    - sum of left two values to get the right one for eg:- 0, 1, 1, 2, 3, 5, 8, 13, 21 ...
*/

const printFibonacciSeries = (totalValues)=>{
    let n1 = 0;
    let n2 = 1;
    let nextTerm;
    for(let i=0; i<totalValues; i++){
        console.log(n1)
        nextTerm = n1+n2
        n1 = n2
        n2 = nextTerm;
    }
}
printFibonacciSeries(4)

// ============================= =================== ======================



