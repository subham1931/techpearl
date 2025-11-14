function reverseNumber(nums){
    // let reversed = 0;
    // let isNeative = nums < 0;

    // nums = Math.abs(nums);

    // while (nums > 0){
    //     let digit = nums % 10;
    //     reversed = reversed * 10 + digit;
    //     nums = Math.floor(nums / 10);
    // }

    // return isNeative ? -reversed : reversed;

    return parseInt(Math.abs(nums).toString().split("").reverse().join("")) * Math.sign(nums);
}

console.log(reverseNumber(12345));
console.log(reverseNumber(-9876));
