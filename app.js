// // Exercise 1
function squareNumber(num) {
    return num * num;
}
console.log(squareNumber(2));

// // Exercise 2
function circleArea(r) {
    return r * r * Math.PI
}

function circlePerimeter(r) {
    return 2 * r * Math.PI
}

console.log(circleArea(5))
console.log(circlePerimeter(5))

// // Exercise 3
function factorial(num) {
    if (num === 1) {
        return 1;
    }
    return num * factorial(num - 1);
}
console.log(factorial(5))

// Exercise 4
function isNumber(input) {
    return !Number.isNaN(Number(input)) ? true : false;
}
console.log(isNumber("4"))

// Exercise 5
function min(a, b, c) {
    return Math.min(a, b, c);
}
console.log(min(5, 6, 8))


// Exercise 6
function isPositiveInteger(input) {
    return (Number.isInteger(Number(input)) && Number(input) > 0) ? true : false
}
console.log(isPositiveInteger("4"))

// Exercise 7
function swap(a, b) {
    let array = [a, b];
    for (let i = 0; i < array.length - 1; i++) {
        let temp = array[0];
        array[i] = array[i + 1];
        array[i + 1] = temp;
    }
    return array;
}
console.log(swap(4, 6))

// Exercise 8
let array = [14, -3, 27, 0, 9];
function reverse(array) {
    return array.reverse()
}
console.log(reverse())

// Exercise 9
function countChar(arr, target) {
  const count = arr.filter((ch) => ch === target).length;
  return count > 0 ? count : -1;
}




