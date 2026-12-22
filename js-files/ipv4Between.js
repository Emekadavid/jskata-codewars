function ipsBetween(start, end){
  // validate the start and end string
  // as string, as zero length
  if(typeof start !== "string" || typeof end !== "string" ||
    start.length === 0 || end.length === 0
  ) return null;

  // trim and split each to dump into an array of strings
  const startArr = start.trim().split(".").map(str => str.trim());
  const endArr = end.trim().split(".").map(str => str.trim());
  if(startArr.length !== 4 || 
    startArr.some(str => !/^\d+$/.test(str))  || 
    endArr.length !== 4 || 
    endArr.some(str => !/^\d+$/.test(str))) return null;


  // using the base-256 odometer method for ipv4 count
  // the span between them, excluding the last rightmost
  let totalSum = 0;
  for(let i=3; i >= 0; i--){
    totalSum += (Number.parseInt(endArr[i]) - Number.parseInt(startArr[i])) * (256**(3-i));
  }
  // since the last end address is not included remove it
  return totalSum;
}
console.log(ipsBetween("10.0.0.0", "10.0.1.0"));