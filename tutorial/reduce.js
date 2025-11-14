const nums = [1,2,3,4,5];

const ans = nums.reduce((acc,curr) => {
    return acc + curr;
},0)

console.log(
    ans
);
