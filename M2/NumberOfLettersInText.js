function NumberOfLetters(text) {
  count = 0;
  for (let i = 0; i < text.length; i++) {
    count++;
  }
  return count;
}
let input = prompt("enter a word");
let letters = NumberOfLetters(input);
alert(letters);
