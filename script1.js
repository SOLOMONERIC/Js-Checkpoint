// Reverse a String: Write a function that reverses a given string.

let str = "Hello, World!";

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString(str)); 
