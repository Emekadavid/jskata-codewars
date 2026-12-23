function sumIntervals(intervals) {
  // There are no intervals to measure, so the total length is zero.
  if (intervals.length === 0) return 0;

  // Make a sorted copy so the original input is not changed.
  // Sorting by the first number puts intervals in reading order.
  const sorted = intervals.slice().sort((a, b) => a[0] - b[0]);

  let total = 0;
  // Start by tracking the first interval.
  // currentStart is its left edge and currentEnd is its right edge.
  let [currentStart, currentEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];

    // If this interval starts before or at the end of the current 
    // one,
    // the intervals overlap or touch. They can be combined.
    if (start <= currentEnd) {
      // Move the right edge farther right only if needed.
      // Keeping the larger end prevents a shorter interval 
      // from shrinking it.
      if (end > currentEnd) {
        currentEnd = end;
      }
    } else {
      // The current interval no longer overlaps the next one.
      // Add its length to the total, then begin tracking the next interval.
      total += currentEnd - currentStart;
      currentStart = start;
      currentEnd = end;
    }
  }

  // Add the final interval because the loop has already finished it.
  total += currentEnd - currentStart;
  return total;
}

const intArr = [[1, 5], [10, 20], [1, 6], [16, 19], [5, 11]];
console.log(sumIntervals(intArr)); // 19  ([1, 6] + [5, 11] + [10, 20] -> [1, 20] => 19)