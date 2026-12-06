class Solution {
    /**
     * @param {string} haystack
     * @param {string} needle
     * @return {number}
     */
    strStr(haystack, needle) {
        let h = haystack.length;
        let n = needle.length;

        for (let i=0, j=i+(n-1); j<h; i++, j++) {
            let str = "";
            for (let k=i; k<=j; k++) { str += haystack[k]; }
            if (str === needle) return i; // Match found
        }

        return -1; // Match not found
    }
}
