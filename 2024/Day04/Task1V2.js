const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => line.trimEnd());

const numRows = input.length;
const numCols = input[0].length;

const directions = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

let count = 0;

function checkWord(row, col, dirRow, dirCol) {
  const word = "XMAS";
  for (let i = 0; i < word.length; i++) {
    const newRow = row + i * dirRow;
    const newCol = col + i * dirCol;
    if (newRow < 0 || newRow >= numRows || newCol < 0 || newCol >= numCols || input[newRow][newCol] !== word[i]) {
      return false;
    }
  }
  return true;
}

for (let row = 0; row < numRows; row++) {
  for (let col = 0; col < numCols; col++) {
    if (input[row][col] === "X") {
      for (const [dirRow, dirCol] of directions) {
        if (checkWord(row, col, dirRow, dirCol)) {
          count++;
        }
      }
    }
  }
}

console.log(count);
