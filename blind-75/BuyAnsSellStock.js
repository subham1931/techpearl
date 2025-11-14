function Solution(prices) {
    let buy = prices[0];
    let profit = 0;


    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < buy) {
            buy = prices[i];
        } else {
            profit = Math.max(profit, prices[i] - buy);
        }
    }

    return profit;
}

console.log(Solution([7, 1, 5, 3, 6, 4]
));
