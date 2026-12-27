class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const counter = {};

        for (let n of nums) {
            counter[n] = (counter[n] || 0) + 1;
        }

        for (let n in counter) {
            if (counter[n] > 1) return true;
        }

        return false;
    }
}
