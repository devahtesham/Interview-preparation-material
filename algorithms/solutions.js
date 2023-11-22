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


// function quickSort(arr) {
//     if (arr.length <= 1) {
//         return arr; // Base case: an array with 0 or 1 element is already sorted
//     }

//     const pivot = arr[Math.floor(Math.random() * arr.length)]; // Choose a random pivot
//     const left = [];
//     const right = [];

//     for (const element of arr) {
//         if (element < pivot) {
//             left.push(element);
//         } else if (element > pivot) {
//             right.push(element);
//         }
//         // Elements equal to the pivot are ignored, as they are already in their correct positions
//     }

//     return [...quickSort(left), pivot, ...quickSort(right)];
// }

let unsortedArray = [10, 40, 30, 20, 50, 70, 90, 80, 60]
let sortedArray = quickSort(unsortedArray);
console.log('sortedArray', sortedArray)
console.log('unsortedArray', unsortedArray)

