function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}
let input = prompt("Enter the temprature in Fahrenheit")
let Fahrenheit = celsiusToFahrenheit(input)
alert("The temprature =" + Fahrenheit);