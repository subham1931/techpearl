function quickSort(nums) {
    if (nums.length < 2) return nums;

    let pivort = nums[nums.length - 1];
    let left = [];
    let right = [];
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] > pivort) {
            right.push(nums[i])
        }
        else {
            left.push(nums[i]);
        }
    }

    return [...quickSort(left), pivort, ...quickSort(right)]
}

console.log(quickSort([8,20,-2,4,6]));
