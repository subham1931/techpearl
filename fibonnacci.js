// function fibonacci(n) {
//     if (n <= 0) return [];

//     if (n === 1)
//         return [1];

//     let a = 1, b = 1;
//     const result = [a, b];

//     for (let i = 2; i < n; i++) {
//         const temp = a + b;
//         result.push(temp);
//         a = b;
//         b = temp;
//     }
//     return result;
// };


//recursion
function recursioFibonacci(n) {
    if (n < 2) return n;

    return recursioFibonacci(n - 1) + recursioFibonacci(n - 2);
}
// console.log(fibonacci(5));
// console.log(fibonacci(2));
// console.log(fibonacci(1));
// console.log(fibonacci(0));

console.log(recursioFibonacci(5));
console.log(recursioFibonacci(2));
console.log(recursioFibonacci(1));
console.log(recursioFibonacci(0));
