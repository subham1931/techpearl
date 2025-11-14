// function Solution(nums){
//     let set = new Set(nums);

//     return set.length !== nums.length;
// }



function Solution(nums){
    let map = new Map();
    
    for(let i of nums){
        if (map.has(i)) return true;
        map.set(i)
    }
    return false;
}

console.log(Solution([1,2,3,1]));
