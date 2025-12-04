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

const replaceAt = (str, index, replacement) => {
  return str.substring(0, index) + replacement + str.substring(index + 1);
}
reponse = 0;

tableau = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
paper = true;
while (paper) {
  rolls = reponse;
  for (let i = 0; i < lengthLignes; i++) {
    for (let j = 0; j < lengthColonnes; j++) {
      if (input[i][j] === "@") {
        combien = 0;
        for (let k = 0; k < tableau.length; k++) {
          const newi = i + tableau[k][0];
          const newj = j + tableau[k][1];
          if (isInBoundary(newi, newj)) {
            if (input[newi][newj] === "@") {
              combien += 1;
            }
          }
        }
        if (combien < 4) {
          reponse += 1;
          input[i] = replaceAt(input[i], j, ".");
        }
      }
    }
  }

  if (rolls === reponse) {
    paper = false;
  }
}

console.log("Response :", reponse);
