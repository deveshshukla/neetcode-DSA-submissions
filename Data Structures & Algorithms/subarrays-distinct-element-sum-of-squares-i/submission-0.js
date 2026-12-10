class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    sumCounts(nums) {
        let n = nums.length;
        let res = 0;

        for (let i = 0; i < n; i++) {
            let set = new Set();
            for (let j = i; j < n; j++) {
                set.add(nums[j]);
                res += Math.pow(set.size, 2);
            }
        }
        
        return res;
    }
}
