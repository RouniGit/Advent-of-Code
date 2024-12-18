const fs = require("fs");

const input0 = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .filter((line) => line.trim() !== "")
  .map((line) => line.split(",").map(Number));

const gridSize = 71;
const grid = Array.from({ length: gridSize }, () => Array(gridSize).fill("."));

input0.forEach(([x, y]) => {
  if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
    grid[y][x] = "#";
  }
});

grid[0][0] = "S"; 
grid[70][70] = "E"; 

const horizontalBorder = "#".repeat(gridSize + 2);
const gridWithBorder = [
  horizontalBorder,
  ...grid.map((row) => `#${row.join("")}#`),
  horizontalBorder,
];

const gridText = gridWithBorder.join("\n");

fs.writeFileSync("output.txt", gridText, "utf8");