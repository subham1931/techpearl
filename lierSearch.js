function liner(nums,target){
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target){
            return i;
        }
    }
    return -1;
}

console.log(`Target found at position ${liner([1,2,3,4,5],2)}`);
