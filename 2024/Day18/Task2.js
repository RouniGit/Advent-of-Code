const fs = require("fs");

const minimumSteps=(grid)=> {
  const rows = grid.length;
  const cols = grid[0].length;

  let start, end;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "S") start = [r, c];
      if (grid[r][c] === "E") end = [r, c];
    }
  }

  const directions = [
    [-1, 0],
    [1, 0], 
    [0, -1],
    [0, 1], 
  ];

  const queue = [[...start, 0]];
  const visited = new Set();
  visited.add(start.join(","));

  while (queue.length > 0) {
    const [currentRow, currentCol, steps] = queue.shift();

    if (currentRow === end[0] && currentCol === end[1]) {
      return steps;
    }

    for (const [dr, dc] of directions) {
      const newRow = currentRow + dr;
      const newCol = currentCol + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && grid[newRow][newCol] !== "#" && !visited.has(`${newRow},${newCol}`)) {
        queue.push([newRow, newCol, steps + 1]);
        visited.add(`${newRow},${newCol}`);
      }
    }
  }

  return -1;
}

const input = fs.readFileSync("output.txt", "utf-8").split("\n").map((line) => line.split(""));

console.log(minimumSteps(input));
