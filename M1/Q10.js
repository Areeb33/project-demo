function swapFirstLast(str) {
  return str[str.length - 1] + str.slice(1, -1) + str[0];
}
let input = prompt("Enter a string ");
let swapped = swapFirstLast(input);
alert("Swapped: " + swapped);
