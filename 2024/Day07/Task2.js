const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((line) => line.trimEnd());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

console.log("Nombre total de boucles possibles:", input, lengthLignes, lengthColonnes);
