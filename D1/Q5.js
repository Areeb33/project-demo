function AreaTri (a,b,c) {
    const s = a + b + c/2
    return Math.sqrt(s * (s - a) * (s - b) * (s - c))
}
let input1 = prompt("First Number");
let input2 = prompt("Second Number");
let input3 = prompt("Third Number");

const Area = AreaTri(input1,input2,input3);
alert("The area of triangle =" + Area)
