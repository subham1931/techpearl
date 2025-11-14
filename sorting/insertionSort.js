function insertionSort(nums) {
    for (let i = 1; i < nums.length ; i++) {
        let nti = nums[i];
        let j = i - 1;
        while (j >= 0 && nums[j] > nti) {
            nums[j + 1] = nums[j];
            j = j - 1;
        }

        nums[j + 1] = nti;
    }

    return nums;
}

console.log(insertionSort([8, 20, -2, 4, -6]));
