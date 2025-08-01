function isMultipleOf3Or7(num) {
  if (num % 3 === 0 || num % 7 === 0) {
    return true;
  } else {
    return false;
  }
}
let input = prompt("Enter a number ");
let number = isMultipleOf3Or7(input);
alert(number);
