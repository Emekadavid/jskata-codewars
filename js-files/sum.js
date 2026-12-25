function sum(n){
  // given any number, n, find number of ways to add all the initial 
  // integers before it to get n as a sum, including n itself
  // e.g n=3, we could have 1+1+1, 1+2, and 3. so for n the sum or
  // number of ways are 3
  
  // For positive n from 1 through 3, the number of partitions is n.
  // "1" has 1 partition, "2" has 2 partitions, and "3" has 3 partitions.
  if (n >= 1 && n <= 3) {
    return n;
  }

  // Otherwise, use the partition-count algorithm.
  const numWays = new Array(n + 1).fill(0);
  numWays[0] = 1;

  // create a part size for the outer loop and 
  // for the inner loop we keep adding the part to the total
  // since total cannot be greater than part, start inner
  // loop with total = part
  for (let part = 1; part <= n; part++) {
    for (let total = part; total <= n; total++) {
      numWays[total] = numWays[total] + numWays[total - part];
    }
  }
  return numWays[n];
}