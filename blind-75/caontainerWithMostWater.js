function Solution(h) {
    let s = 0, e = h.length - 1;
    let maxWater = 0;

    while (s < e) {
        let w = e - s;
        let minnH = Math.min(h[s], h[e]);
        let water = w * minnH;
        maxWater = Math.max(water, maxWater);

        if (h[s] > h[e]) {
            e--;
        } else {
            s++;
        }
    }
    return maxWater;
}

let height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
console.log(Solution(height));
