function addTwoStrings(str1, str2) {
  let num1 = parseInt(str1);
  let num2 = parseInt(str2);
  let Added = num1 + num2;
  let finalString = Added.toString();
  return finalString;
}
let input1 = prompt("First Number");
let input2 = prompt("Second Number");
const Sum = addTwoStrings(input1, input2);
alert("sum: " + Sum);
