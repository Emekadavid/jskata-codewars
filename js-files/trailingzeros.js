function zeros (n) {
  // validate
  if(!Number.isInteger(n)) return null;
  
  let power = 1;
  const BASE = 5;
  let result = 0;
  let divisor = BASE ** power;

  while(n >= divisor){
    result += Math.floor(n/divisor);
    power++;
    divisor = BASE ** power;
  } 
  return result;
}
console.log(zeros(26));
