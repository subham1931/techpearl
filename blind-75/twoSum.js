function solution(nums, target) {
    let map = new Map();

    for (let i = 0; i < nums.length; i++) {
        let complement = target - nums[i];

        if (map.has(complement)) {
            return [i, map.get(complement)];
        }else{
            map.set(nums[i],i);
        }
    }
}

let nums = [2, 7, 11, 15]
let target = 9
console.log(solution(nums, target));
