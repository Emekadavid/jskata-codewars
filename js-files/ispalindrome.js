function isPalindrome(input){
  // clean input
  const cleaned = String(input).toLowerCase().replace(/[^a-z0-9]/g, "");
  // reverse cleaned
  return  cleaned === cleaned.split("").reverse().join("");
}