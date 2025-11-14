function mergeSort(nums) {
    if (nums.length < 2) return nums;


    const mid = Math.floor(nums.length / 2);
    const leftArr = nums.slice(0, mid);
    const rightArr = nums.slice(mid);

    return merge(mergeSort(leftArr), mergeSort(rightArr));
}

function merge(leftArr, rightArr) {
    const sortedArr = [];

    while (leftArr.length && rightArr.length) {
        if (leftArr[0] <= rightArr[0]) {
            sortedArr.push(leftArr.shift());
        } else {
            sortedArr.push(rightArr.shift())
        }
    }
    return [...sortedArr, ...leftArr, ...rightArr];
}

console.log(mergeSort([8, 20, -2, 4, -6]));
