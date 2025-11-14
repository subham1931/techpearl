function Solution(intervals) {
    intervals = intervals.sort((a, b) => a[0] - b[0]);
    const result = [];
    let pair = intervals[0];

    for (const i of intervals) {
        if(pair[1] >= i[0]){
            pair[1] = Math.max(i[1],pair[1]);
        }else{
            result.push(pair);
            pair = i;
        }
    }
    result.push(pair);
    return result;
}

// console.log(Solution([[1, 3], [2, 6], [3, 5], [8, 10], [9, 12], [15, 18]]));
console.log(Solution([[8, 10], [1, 3], [2, 6], [15, 18], [3, 5], [9, 12]]));

// Solution([[8, 10], [1, 3], [2, 6], [15, 18], [3, 5], [9, 12]])