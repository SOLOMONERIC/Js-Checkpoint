// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function minMax(numbers) {
  if (!numbers || numbers.length === 0) return [null, null];
  let min = numbers[0];
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) min = numbers[i];
    if (numbers[i] > max) max = numbers[i];
  }
  return [min, max];
}

console.log(minMax(numbers));
