const { Console } = require("console");
const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

let startCoordinates = [];

for (let i = 0; i < input.length; i++) {
  for (let j = 0; j < input[i].length; j++) {
    if (input[i][j] === "S") {
      startCoordinates.push(i, j);
      break;
    }
  }
}

const DIRECTIONS = [
  { dx: 1, dy: 0, dir: "S" },
  { dx: -1, dy: 0, dir: "N" },
  { dx: 0, dy: 1, dir: "E" },
  { dx: 0, dy: -1, dir: "W" },
];
let memoir = [];
let reponse = [];

const chemin = (i, j, steps, direction, changement, memo) => {
  if (memo.some((coord) => coord[0] === i && coord[1] === j && coord[2] <= steps)) {
  } else {
    memo.push([i, j, steps]);

    for (const { dx, dy, dir } of DIRECTIONS) {
      const ni = i + dx;
      const nj = j + dy;

      if (input[ni][nj] === "E") {
        reponse.push(steps + 1 + changement * 1000);
      }

      if (isInBoundary(ni, nj) && input[ni][nj] === ".") {
        let newChangement = direction !== dir ? changement + 1 : changement;
        chemin(ni, nj, steps + 1, dir, newChangement, memo);
      }
    }
  }
};

chemin(startCoordinates[0], startCoordinates[1], 0, "E", 0, memoir);
if (reponse.length > 0) {
  console.log(Math.min(...reponse));
} else {
  console.log("No valid path found");
}
