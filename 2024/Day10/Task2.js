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
let reponse = 0;
const chemin = (i, j, nombre) => {
  // console.log(i, j, nombre);
  if (nombre === 0) {
    reponse++;
    return;
  }
  if (isInBoundary(i - 1, j) && input[i - 1][j] == nombre - 1) {
    chemin(i - 1, j, nombre - 1);
  }
  if (isInBoundary(i + 1, j) && input[i + 1][j] == nombre - 1) {
    chemin(i + 1, j, nombre - 1);
  }
  if (isInBoundary(i, j + 1) && input[i][j + 1] == nombre - 1) {
    chemin(i, j + 1, nombre - 1);
  }

  if (isInBoundary(i, j - 1) && input[i][j - 1] == nombre - 1) {
    chemin(i, j - 1, nombre - 1);
  }
};

for (let i = 0; i < lengthLignes; i++) {
  for (let j = 0; j < lengthColonnes; j++) {
    if (input[i][j] === "9") {
      chemin(i, j, 9);
    }
  }
}

console.log(reponse);
