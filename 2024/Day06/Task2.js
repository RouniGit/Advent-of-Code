const fs = require("fs");
const v8 = require("v8");
v8.setFlagsFromString("--stack-size=2147483647");

const input = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((line) => line.trimEnd());

const searchString = "^";
const foundLineIndex = input.findIndex((line) => line.includes(searchString));
const foundLine = input.find((line) => line.includes(searchString));
const foundColIndex = foundLine.indexOf(searchString);

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

const directions = {
  haut: { di: -1, dj: 0, nextDirection: "droite", marker: "X" },
  droite: { di: 0, dj: 1, nextDirection: "bas", marker: "Y" },
  bas: { di: 1, dj: 0, nextDirection: "gauche", marker: "Z" },
  gauche: { di: 0, dj: -1, nextDirection: "haut", marker: "W" },
};

const chemin = (startI, startJ, initialDirection, inputModifie, outputCopie) => {
  let i = startI;
  let j = startJ;
  let direction = initialDirection;

  while (true) {
    const { di, dj, nextDirection, marker } = directions[direction];
    const newI = i + di;
    const newJ = j + dj;

    if (!isInBoundary(newI, newJ)) {
      return 0;
    }

    if (inputModifie[newI][newJ] === "#") {
      direction = nextDirection;
      continue;
    }

    if (outputCopie[newI][newJ] === marker) {
      return 1;
    }

    outputCopie[newI][newJ] = marker;
    i = newI;
    j = newJ;
  }
};

let bouclesCount = 0;

for (let i = 0; i < input.length; i++) {
  for (let j = 0; j < input[i].length; j++) {
    if (input[i][j] !== "#") {
      let inputModifie = input.map((ligne) => ligne.slice());
      inputModifie[i] = inputModifie[i].replaceAt(j, "#");
      let outputCopie = inputModifie.map((ligne) => ligne.split(""));

      let boucle = chemin(foundLineIndex, foundColIndex, "haut", inputModifie, outputCopie);

      if (boucle === 1) {
        bouclesCount++;
      }
    }
  }
}

console.log("Nombre total de boucles possibles:", bouclesCount);
