function rotateLeft(arr) {
  const last = arr.pop();
  arr.unshift(last);
  return arr;
}
