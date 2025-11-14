function Solution(nums){
    let s = 0,e = nums.length - 1;
    while(s < e){
        let mid = Math.floor((s + e) /2);
        if (nums[e] < nums[mid]){
            s = mid + 1;
        }else{
            e = mid;
        }
    }
    return nums[s];
}

console.log(Solution([3,4,5,1,2]));
