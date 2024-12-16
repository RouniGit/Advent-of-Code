const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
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

let reponse = [];
let visited = new Map();

const chemin = (startX, startY) => {
  let queue = [[startX, startY, 0, "", 0]];

  while (queue.length > 0) {
    const [x, y, steps, direction, changements] = queue.shift();

    const key = `${x},${y}`;
    if (visited.has(key) && visited.get(key) <= steps) {
      continue;
    }
    visited.set(key, steps);

    for (const { dx, dy, dir } of DIRECTIONS) {
      const ni = x + dx;
      const nj = y + dy;

      if (!isInBoundary(ni, nj)) {
        continue;
      }

      if (input[ni][nj] === "E") {
        reponse.push(steps + 1 + changements * 1000);
        continue;
      }

      if (input[ni][nj] === ".") {
        let newChangement = direction !== dir ? changements + 1 : changements;
        queue.push([ni, nj, steps + 1, dir, newChangement]);
      }
    }
  }
};

chemin(startCoordinates[0], startCoordinates[1]);

if (reponse.length > 0) {
  console.log(Math.min(...reponse));
} else {
  console.log("No valid path found");
}
