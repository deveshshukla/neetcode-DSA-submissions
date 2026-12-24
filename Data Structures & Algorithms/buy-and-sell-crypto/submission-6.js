class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let i=0; // Low 
        let j=i+1; // High
        let profit = 0;

        while (j < prices.length) {
            if (prices[j] < prices[i]) {
                i=j;
            }else {
                profit = Math.max(profit, prices[j]-prices[i]);
                j++;
            }
        }
        return profit;
    }
}
