function Solution(nums) {
    let set = new Set(nums);

    return set.size !== nums.length;
}

console.log(Solution([1, 2, 3, 1]));