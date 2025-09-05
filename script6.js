// Filter Array: Implement a function that filters out elements from an array based on a given condition.

let arr = [1, "hello", 2, "world", 3, 0];

function filterArray(arr, condition) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(condition);
}

let isNumber = (value) => typeof value === "number" && value !== 0;

let filteredArr = filterArray(arr, isNumber);
console.log(filteredArr);