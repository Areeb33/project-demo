function Palindrome(str) {
  let Str1 = str.toLowerCase();
  let reversedStr = Str1.split("").reverse().join("");
  return Str1 === reversedStr;
}
let input = prompt("Enter a string to check if it's a palindrome:");

if (Palindrome(input)) {
  alert("Yes, it's a palindrome!");
} else {
  alert("No, it's not a palindrome.");
}
