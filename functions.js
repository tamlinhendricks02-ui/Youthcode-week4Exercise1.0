//Create a function called  multiply' that will take in 3 parameters and multiply all 3 numbers together. 
function multiply (a, b, c) {
  return a * b * c;
}
console.log(multiply(4, 5, 6));

//Create a function expression called 'convertToSeconds' that takes in a number of minutes as an argument and returns the amount in seconds. 
function convertToSeconds(minutes) {
  return minutes * 60;
}
console.log(convertToSeconds(30));

//Create a function called fahrenheitToCelsius that takes the temperatureasan parameter and returns the equivalent temperature in Celsius.
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 /
  9;
}
console.log(fahrenheitToCelsius)(100);

// Create a function that takes a string as a parameter and returns thereverseof the string.
function reverseString(str) {
  if (str === "" ) {
    return str;
  } else {
    return reverseString(str.substr(1)) + str[0];
  }
}
console.log(reverseString("Hello"));

//Create a function that takes in a string and returns the number of Vowelsinthe sentence.
function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
 }
 return count;
}
console.log(countVowels("Hello World"));

//Create a “isPrime” function that takes a number as a parameter andreturnstrue if the number is prime, and false otherwise. Make sure to test your codewith4numbers
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(isPrime(2));
console.log(isPrime(3));
console.log(isPrime(4));
console.log(isPrime(5));
