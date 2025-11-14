function isPerfectSqure (nums) {
    ans = "Yes";

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] * nums[i] != nums[i + 1]){
            ans = "NO";
            break;
        }
    }
    return ans;
}

nums = [5,25,50,100,125];
console.log(isPerfectSqure(nums));
console.log(isPerfectSqure([4,9,16,25]));