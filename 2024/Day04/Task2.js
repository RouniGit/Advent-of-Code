const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => line.trimEnd());

const numRows = input.length;
const numCols = input[0].length;

let count = 0;

function isMAS(line) {
  return line === "MAS" || line === "SAM";
}

function checkXMAS(row, col) {
  if (
    row - 1 < 0 ||
    row + 1 >= numRows ||
    col - 1 < 0 ||
    col + 1 >= numCols
  ) {
    return false;
  }

  const diag1 = input[row - 1][col - 1] + input[row][col] + input[row + 1][col + 1];
  const diag2 = input[row + 1][col - 1] + input[row][col] + input[row - 1][col + 1];

  return isMAS(diag1) && isMAS(diag2);
}

for (let row = 0; row < numRows; row++) {
  for (let col = 0; col < numCols; col++) {
    if (input[row][col] === "A" && checkXMAS(row, col)) {
      count++;
    }
  }
}

console.log(count);
