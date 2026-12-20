function validateMatrix(matrix){
  // validate each row and for each row, validate elements
  for(let row=0; row < matrix.length; row++){
    if(!Array.isArray(matrix[row])) return null;
    //for each row, validate entries
    for(let ele = 0; ele < matrix[row].length; ele++){
      if(typeof matrix[row][ele] !== "number") return null;
    }
  }
  return true;
}
function snail(matrix){
  // valid matrix and entries
  if(!validateMatrix(matrix)) return null;
  // initial recursion conditions
  let rowCounter = matrix.length;
  let colCounter = matrix[0] ?.length ?? 0;
  let finalResult = [];

  // base recursion conditions
  if(rowCounter === 0 || colCounter === 0) return [];
  if(rowCounter === 1 || colCounter === 1){
      return matrix.flat();
  }

  // here comes recursion
  // copy first row
  let firstRow = matrix[0];
  finalResult.push(...firstRow);
  let lastCol = matrix.slice(1).map(row => row[row.length -1 ]);
  finalResult.push(...lastCol);
  let lastRow = matrix[rowCounter-1].slice(0, -1).reverse();
  finalResult.push(...lastRow);
  const firstCol = matrix.slice(1, -1).map(row => row[0]).reverse();
  finalResult.push(...firstCol);
 
  // call snail again
  const innerMatrix = matrix.slice(1, -1).map(row => row.slice(1, -1));
  finalResult.push(...snail(innerMatrix));
  return finalResult;
}
const matrix = [[ 1, 2, 3, 6, 9, 8, 7, 4, 5 ]];
console.log(snail(matrix));
