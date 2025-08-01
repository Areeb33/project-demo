let a = 0,
  b = 1;
console.log("First 10 Fibonacci numbers:");
for (let i = 0; i < 10; i++) {
  console.log(a);
  let c = a + b;
  a = b;
  b = c;
}
