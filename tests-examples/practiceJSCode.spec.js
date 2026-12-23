function checkPalindrome(nums) {
const original = nums;
let reversed = 0;

if(nums<0){
    return false;
}
while (nums > 0) {
let digit = nums % 10;
reversed = reversed *10 + digit;
nums = Math.floor(nums / 10);

}

return original === reversed;

}
console.log(checkPalindrome(121)); // true


