const fs = require("fs");

// Lecture du fichier input.txt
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
let endCoordinates = [];

for (let i = 0; i < input.length; i++) {
  for (let j = 0; j < input[i].length; j++) {
    if (input[i][j] === "S") {
      startCoordinates = [i, j];
    }
    if (input[i][j] === "E") {
      endCoordinates = [i, j];
    }
  }
}

const DIRECTIONS = [
  { dx: 1, dy: 0, dir: "S", arrow: "v" },
  { dx: -1, dy: 0, dir: "N", arrow: "^" },
  { dx: 0, dy: 1, dir: "E", arrow: ">" },
  { dx: 0, dy: -1, dir: "W", arrow: "<" },
];

let pathFound = false;
let shortestPath = [];

const chemin = (i, j, steps, direction, changement, memo, currentPath) => {
  if (memo.some((coord) => coord[0] === i && coord[1] === j && coord[2] <= steps)) {
    return;
  }

  memo.push([i, j, steps]);

  for (const { dx, dy, dir, arrow } of DIRECTIONS) {
    const ni = i + dx;
    const nj = j + dy;

    if (isInBoundary(ni, nj)) {
      if (input[ni][nj] === "E") {
        pathFound = true;
        const finalPath = [...currentPath, { x: i, y: j, arrow }];
        if (shortestPath.length === 0 || finalPath.length < shortestPath.length) {
          shortestPath = finalPath;
        }
      }

      if (input[ni][nj] === ".") {
        let newChangement = direction !== dir ? changement + 1 : changement;
        chemin(ni, nj, steps + 1, dir, newChangement, memo, [...currentPath, { x: i, y: j, arrow }]);
      }
    }
  }
};

chemin(startCoordinates[0], startCoordinates[1], 0, "", 0, [], []);

let outputGrid = input.map((row) => row.split(""));

for (const { x, y, arrow } of shortestPath) {
  if (outputGrid[x][y] === ".") {
    outputGrid[x][y] = arrow;
  }
}

const outputString = outputGrid.map((row) => row.join("")).join("\n");
fs.writeFileSync("output.txt", outputString);
console.log("Chemin le plus court trouvé et enregistré dans output.txt");
