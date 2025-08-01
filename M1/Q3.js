function LargestNumber(arr) {
    return Math.max(...arr); 
}

let numbers = [12, 45, 2, 67, 34, 89, 5];
let largest = LargestNumber(numbers);

alert("The largest number is: " + largest); 
