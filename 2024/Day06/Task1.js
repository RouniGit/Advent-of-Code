const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((line) => line.trimEnd());

// Copie de `input` pour `output`
let output = input.map((line) => line.split(""));

const searchString = "^";
const foundLineIndex = input.findIndex((line) => line.includes(searchString));
const foundLine = input.find((line) => line.includes(searchString));
const foundColIndex = foundLine.indexOf(searchString);
const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};
// console.log(output.map((line) => line.join("")).join("\n"), "\n", i, j, direction, "\n");

let reponse = 0;

let i = 0;

const chemin = (i, j, direction) => {
  if (direction === "haut") {
    if (!isInBoundary(i - 1, j)) {
      return reponse;
    }
    if (input[i - 1][j] === "#") {
      chemin(i, j, "droite");
    } else {
      if (!(output[i][j] === "X")) {
      }
      reponse++;
      output[i][j] = "X";
      chemin(i - 1, j, "haut");
    }
  }

  if (direction === "droite") {
    if (!isInBoundary(i, j + 1)) {
      return reponse;
    }
    if (input[i][j + 1] === "#") {
      chemin(i, j, "bas");
    } else {
      if (!(output[i][j] === "X")) {
      }
      reponse++;
      output[i][j] = "X";
      chemin(i, j + 1, "droite");
    }
  }

  if (direction === "bas") {
    if (!isInBoundary(i + 1, j)) {
      return reponse;
    }
    if (input[i + 1][j] === "#") {
      chemin(i, j, "gauche");
    } else {
      if (!(output[i][j] === "X")) {
      }
      reponse++;
      output[i][j] = "X";
      chemin(i + 1, j, "bas");
    }
  }

  if (direction === "gauche") {
    if (!isInBoundary(i, j - 1)) {
      return reponse;
    }
    if (input[i][j - 1] === "#") {
      chemin(i, j, "haut");
    } else {
      if (!(output[i][j] === "X")) {
      }
      reponse++;
      output[i][j] = "X";
      chemin(i, j - 1, "gauche");
    }
  }
};

chemin(foundLineIndex, foundColIndex, "haut");
console.log(reponse + 1);
