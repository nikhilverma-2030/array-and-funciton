// 1. Find Maximum Number

const arr = [4, 8, 2, 11, 6, 7, 10];

function findMax(arr){
    let max = arr[0];

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
};
console.log("Maximum Number: ",findMax(arr));

// 2. Sum of All Elements
const findSum = (arr) =>{
    let sum = 0;

    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
};
console.log("Sum of All Elements: ", findSum(arr));

// 3. Count Odd Numbers
const countOdd = function(arr){
    let count = 0;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 != 0){
            count++;
        }
    }
    return count;
}
console.log("Count of Odd Numbers: ", countOdd(arr));