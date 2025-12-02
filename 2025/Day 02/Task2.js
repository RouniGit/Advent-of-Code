const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split(",")
  .map((x) => x.trim().split("-").map(Number));

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};
reponse = 0;
for (let i = 0; i < lengthLignes; i++) {
    // console.log("Processing line :", input[i]);
  for (let j = input[i][0]; j < input[i][1] + 1; j++) {
    // console.log("testing :", j);
    len = String(j).length;
    for (k = 0; k < len / 2; k++) {
      decoupe = len / 2;
      decoupe = Math.floor(decoupe) + k;
      taille = len - decoupe;
      if (len % taille != 0) {
        continue;
      }
      itteration = len / taille;
      if (itteration < 2) {
        continue;
      }
      patern = String(j).slice(decoupe);
      id = patern.repeat(itteration);
      if (id == String(j)) {
        // console.log("aprouved", j);
        reponse += j;
        break;
      }
    }
  }
}

console.log("Response :", reponse);
