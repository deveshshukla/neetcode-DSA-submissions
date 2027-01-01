class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number[][]}
     */
    findDifference(nums1, nums2) {
        // Optimal approach: use 2 hashset
        let set1 = new Set(nums1);
        let set2 = new Set(nums2);

        let res = [];
        let res1 = [];
        let res2 = [];

        for (let one of set1) {
            if (!set2.has(one)) res1.push(one);
        }

        for (let two of set2) {
            if (!set1.has(two)) res2.push(two);
        }

        res.push(res1);
        res.push(res2);

        return res;
    }
}
