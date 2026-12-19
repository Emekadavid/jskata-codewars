function maxSequence(xs) {
  // validate xs
  if(!Array.isArray(xs)) return null;
  if(xs.length === 0) return 0;
  // validate elements and check if all positive or all negative
  let positiveCount = xs.length;
  let negativeCount = xs.length;
  for(let i = 0; i < xs.length; i++){
    if(typeof xs[i] !== "number" || !Number.isFinite(xs[i])) return null;
    if(xs[i] >= 0){
      positiveCount--;
    } else {
      negativeCount--;
    }
  }
  // check if all neg or all pos
  if(negativeCount === 0) return 0;
  if(positiveCount === 0){
    return xs.reduce((sum, ele) => sum + ele, 0);
  }
  // if here, we have mixed numbers
  let runningMax = xs[0];
  let arrWideMax = xs[0];
  for(let i = 1; i < xs.length; i++){
    runningMax = Math.max(xs[i], runningMax + xs[i]);
    if(runningMax > arrWideMax) arrWideMax = runningMax;
  } 
  return arrWideMax;
}

console.log(maxSequence([2, 1, 3, 4 ]))