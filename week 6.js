let number = 33;

console.log("Number:", number);

if (number % 3 === 0 && number % 11 === 0) {
    console.log("fizz");
} else if (number % 3 === 0) {
    console.log("buzz");
} else if (number % 3 !== 0 && number % 11 !== 0) {
    console.log("fizz buzz");
} else {
    console.log("fizz buzz");
}
