function swapFirstthree(str) {
  return str.slice(-3) + str + str.slice(-3);
}
let input = prompt("Enter a string ");
let swapped = swapFirstthree(input);
alert("Swapped: " + swapped);
