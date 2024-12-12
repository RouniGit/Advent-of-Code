const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let tableau = [];

const isProche = (i, j) => {
  if (isInBoundary(i + 1, j) && input[i + 1][j] === input[i][j]) {
    grille -= 1;
    if (tableau.some(([x, y]) => x === i + 1 && y === j)) {
    } else {
      tableau.push([i + 1, j]);
      grille += 4;
      nombre++;
      isProche(i + 1, j);
    }
  }
  if (isInBoundary(i - 1, j) && input[i - 1][j] === input[i][j]) {
    grille -= 1;
    if (tableau.some(([x, y]) => x === i - 1 && y === j)) {
    } else {
      tableau.push([i - 1, j]);
      grille += 4;
      nombre++;
      isProche(i - 1, j);
    }
  }
  if (isInBoundary(i, j + 1) && input[i][j + 1] === input[i][j]) {
    grille -= 1;
    if (tableau.some(([x, y]) => x === i && y === j + 1)) {
    } else {
      tableau.push([i, j + 1]);
      grille += 4;
      nombre++;
      isProche(i, j + 1);
    }
  }
  if (isInBoundary(i, j - 1) && input[i][j - 1] === input[i][j]) {
    grille -= 1;
    if (tableau.some(([x, y]) => x === i && y === j - 1)) {
    } else {
      tableau.push([i, j - 1]);
      grille += 4;
      nombre++;
      isProche(i, j - 1);
    }
  }
};
let grille = 0;
let nombre = 0;
reponse = 0;
for (let i = 0; i < lengthLignes; i++) {
  for (let j = 0; j < lengthColonnes; j++) {
    if (tableau.some(([x, y]) => x === i && y === j)) {
    } else {
      tableau.push([i, j]);
      grille = 4;
      nombre = 1;
      isProche(i, j);
      console.log(input[i][j], grille, nombre);
      reponse += grille * nombre;
    }
  }
}

console.log(reponse);
