function Solution(nums){
    const n = nums.length;
    let left = Array(n).fill(1);
    let right = Array(n).fill(1);
    let op = Array(n).fill(1);

    // left[0] = nums[0];
    // right[n - 1] = nums[n - 1];

    for(let i =1; i < n; i++){
        left[i] = left[i - 1] * nums[i - 1];
    }

    for(let i = n -2; i >= 0; i--){
        right[i] = right[i + 1] * nums[i + 1];
    }

    for(let i = 0; i<n; i++){
        op[i] = left[i] * right[i]
    }
    return op;

}

console.log(Solution([1,2,3,4]));
