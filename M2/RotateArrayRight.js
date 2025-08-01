function rotateRight(arr) {
  const first = arr.shift();
  arr.push(first);
  return arr;
}
