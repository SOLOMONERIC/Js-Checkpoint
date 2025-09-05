// Sum of Array: Create a function that calculates the sum of all elements in an array.

let arr = [1, 2, 3, 4, 5];

function sumArray(arr) {
  if (!Array.isArray(arr)) return 0;
  return arr.reduce((sum, val) => {
    let num = Number(val);
    return isNaN(num) ? sum : sum + num;
  }, 0);
}
console.log(sumArray(arr)); 