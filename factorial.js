// function factorial(n) {
//     let res = 1;

//     for (let i = 2; i <= n; i++) {
//         res *= i;
//     }
//     return res;
// }
function factorial(n) {
    if (n == 0){
        return 1;
    }

    return n * factorial(n -1); 
}
console.log(`Factorial of 5 is ${factorial(5)}`);
