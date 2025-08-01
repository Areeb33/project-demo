function FindFactorial(f) {
  let product = 1;
  for (let i = 1; i <= f; i++) {
    product = product * i;
  }
  return product;
}
let input = prompt("enter a number");
let final = FindFactorial(input);
alert(final);
