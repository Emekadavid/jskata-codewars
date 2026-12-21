function createStructure(string){
  const words = string.toLowerCase().replace(/[,-]/g, " ")
  .trim()
  .split(" ")
  .filter((word) => word && word !== "and");
  
  // establishing the tokens
  const ones = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  };

  const tens = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50,
    sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  };

  const scales = {
    thousand: 1_000,
    million: 1_000_000,
    billion: 1_000_000_000,
    trillion: 1_000_000_000_000,
  };
  let currentNum = 0;
  let totalNum = 0;
  // loop through words and join them together to a number
  for(let i=0; i < words.length; i++){
    if(words[i] in ones){
      currentNum += ones[words[i]];
    } else if (words[i] in tens){
        currentNum += tens[words[i]];
    } else if(words[i] === "hundred"){
      currentNum = currentNum * 100;
    } else if(words[i] in scales){
      const theScale = scales[words[i]];
      currentNum *= theScale;
      totalNum += currentNum;
      currentNum = 0;
    }
  }
  totalNum += currentNum;
  return totalNum;
}

console.log(createStructure("One hundred and fifty thousand, five hundred and fifty six"));