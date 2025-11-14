function Solution(nums){
    let currMax = nums[0];
    let maxi = nums[0];

    for(let i= 1; i<nums.length; i++){
        currMax = Math.max(nums[i],nums[i] + currMax);
        maxi = Math.max(maxi,currMax);
    }
    return maxi;
}

console.log(Solution([-2,1,-3,4,-1,2,1,-5,4]));
