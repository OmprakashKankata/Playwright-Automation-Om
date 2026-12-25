function longestPalindrome(s) {
    let longest = "";

    for (let i = 0; i < s.length; i++) {
        for (let j = i; j < s.length; j++) {
            const sub = s.substring(i, j + 1);
            // Reverse the substring and compare
            if (sub.length > longest.length && sub === sub.split('').reverse().join('')) {
                longest = sub;
            }
        }
    }

    return longest;
}

console.log(longestPalindrome("babad")); // Output: "bab"