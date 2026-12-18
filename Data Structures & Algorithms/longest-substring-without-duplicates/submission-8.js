class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        // We use sliding-window approach
        // Decrse 'i' every time we hit same char in set
        // otherwise keep incrs 'j' and count the length.

        let res = 0;
        let i=0, j=i;

        let set = new Set();

        while (j<s.length) {
            if (!set.has(s[j])) {
                set.add(s[j]);
                j++;
            }else { // We got hit with same char in str.
                res = Math.max(res, (j-1)-i+1);
                set.delete(s[i]); // delete prev. char
                i++; // Incrse 'i'
            }
        }
        res = Math.max(res, (j-1)-i+1); // Check again

        return res;
    }
}
