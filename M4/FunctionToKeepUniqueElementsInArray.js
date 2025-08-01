function uniqueElements(arr) {
  const unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}
console.log(uniqueElements([1, 21, 3, 13, 21, 21, 2, 2, 3, 4, 4, 3, 1, 1, 1]));
