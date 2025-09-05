// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.

let sentence = "hello world! welcome to javascript.";
function capitalizeWords(sentence) {
    return sentence.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
console.log(capitalizeWords(sentence));