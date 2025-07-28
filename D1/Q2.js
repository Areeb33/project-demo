function Palindrome(str) {
  let cleanStr = str.toLowerCase();
  let reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}
let input = prompt("Enter a string to check if it's a palindrome:");

if (Palindrome(input)) {
  alert("Yes, it's a palindrome!");
} else {
  alert("No, it's not a palindrome.");
}
