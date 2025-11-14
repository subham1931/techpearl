// function binarySearch(nums, target) {
//     let s = 0, e = nums.length - 1;

//     while (s <= e) {
//         let mid = Math.floor(s + (e - s) / 2);
//         if (nums[mid] === target) {
//             return mid;
//         }

//         if (target > nums[mid]) {
//             s = mid + 1;
//         } else if (target < nums[mid]) {
//             e = mid - 1;
//         }
//     }
//     return -1;
// }

//using recursion
function recursionSearch(nums,target,s=0,e=nums.length){
    if(s > e) return -1;

    let mid= Math.floor((s + e) /2);
    if (nums[mid] == target) return mid;

    if (nums[mid] > target){
        return recursionSearch(nums,target,s=0, mid - 1);
    }else{
        return recursionSearch(nums,target, mid + 1, e);
}
}
// console.log(binarySearch([1, 2, 3, 4, 5], 2));
console.log(recursionSearch([1, 2, 3, 4, 5], 2));
