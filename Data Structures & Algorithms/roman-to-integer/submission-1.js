class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    romanToInt(s) {
        // Pre-set all val for quick call
        let mp = new Map();
        mp.set('I', 1);
        mp.set('V', 5);
        mp.set('X', 10);
        mp.set('L', 50);
        mp.set('C', 100);
        mp.set('D', 500);
        mp.set('M', 1000);

        let n = s.length;
        let total = 0;

        for (let i=n-1; i>=0;) {
            if (mp.get(s[i]) > mp.get(s[i-1])) {
                total += (mp.get(s[i])-mp.get(s[i-1]));
                i -= 2; // Skip nxt char
            }else {
                total += mp.get(s[i]);
                i--;
            }
        }
        return total;
    }
}
