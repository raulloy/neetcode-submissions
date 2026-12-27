class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        const counter = {};

        for (let val of s) {
            counter[val] = (counter[val] || 0) + 1;
        }

        for (let key of t) {
            if (!counter[key]) return false;

            counter[key]--;
        }

        return true;
    }
}
 