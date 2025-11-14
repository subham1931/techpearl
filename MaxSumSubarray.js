function Solution(nums) {
    let cursum = nums[0];
    let maxi = nums[0];

    for (let i = 0; i < nums.length; i++) {
        cursum = Math.max(nums[i], cursum + nums[i]);
        maxi = Math.max(maxi, cursum);
    }
    return maxi;
}

console.log(Solution([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
