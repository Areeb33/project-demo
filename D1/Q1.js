function reverseString(str) {
  return str.split('').reverse().join('');
}
let input = prompt("Enter a string to reverse:");
const reversed = reverseString(input);

alert("Reversed string: " + reversed);