function matches(number, numbers) {
  return numbers.includes(number);
}


function isPalindrome(input){
  // clean input
  const cleaned = String(input).toLowerCase().replace(/[^a-z0-9]/g, "");
  // reverse cleaned
  return  cleaned === cleaned.split("").reverse().join("");
}


function isSequentialDecreasing(input) {
  const s = String(input).trim();
  if (!/^\d{3,}$/.test(s)) return false;

  for (let i = 1; i < s.length; i++) {
    if (Number(s[i]) !== Number(s[i - 1]) - 1) {
      return false;
    }
  }
  return true;
}

function isSequentialIncreasing(input) {
  const s = String(input).trim();
  if (!/^\d{3,}$/.test(s)) return false;

  for (let i = 1; i < s.length; i++) {
    if (Number(s[i]) !== (Number(s[i - 1]) + 1) % 10) {
      return false;
    }
  }
  return true;
}

function semiInteresting(number, checkFunction){
  if(checkFunction(number + 1) === true || checkFunction((number + 2)) === true){
      return true;
    } else {
      return false;
    }
}

function isInteresting(number, awesomePhrases) {
  // number must be from 100, or 2 and 1 not considered
  if(number < 100){
    if(number + 1 >= 100 || number + 2 >= 100){
      return 1;
    } else {
      return 0;
    }
  } 
  // soft assert
  if (!Number.isInteger(number) || number < 0 || number > 1_000_000_000) return 0;
  // flatten awesomePhrases
  const flatPhrase = awesomePhrases.flat()
  // check if array is not one
  if(!Array.isArray(awesomePhrases)) return 0;
  // error checking for 0 returns ended

  // first return, digit followed by all zeros
  // Including 0, optional sign, and optional decimal zeros like "5.00"
  const isRoundNumber = (number) => /^(?:0+|[1-9]0*)$/.test(String(number).trim());
  if(isRoundNumber(number) || isSequentialIncreasing(number) || 
    isSequentialDecreasing(number) || isPalindrome(number) ||
    matches(number, awesomePhrases)) return 2;
  
  if(semiInteresting(number, isRoundNumber) || 
    semiInteresting(number, isSequentialIncreasing) ||
    semiInteresting(number, isSequentialDecreasing) ||
    semiInteresting(number, isPalindrome) || 
    semiInteresting(number, n => matches(n, awesomePhrases))) {
    return 1;
  } else {
    return 0;
  }
   
}

console.log(isInteresting(98, [1337, 256]));