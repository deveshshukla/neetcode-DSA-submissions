class Solution {
    /**
     * @param {string[]} arr
     * @param {number} k
     * @return {string}
     */
    kthDistinct(arr, k) {
        // Use map to store idx wise with there frq. cnt.
        let mp = new Map();
        let cnt = 0;

        // Frq. Map
        for (let i=0; i<arr.length; i++) {
            mp.set(arr[i], (mp.get(arr[i]) || 0) + 1);
        }
        
        for (let i=0; i<arr.length; i++) {
            if (mp.get(arr[i]) === 1) cnt++;
            if (cnt === k) return arr[i];
        }

        return "";
    }
}
