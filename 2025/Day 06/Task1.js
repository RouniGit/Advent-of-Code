const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim().split(" ").filter(Boolean));

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};
reponse = 0;

formules = input[lengthLignes - 1];

nombres = input.slice(0, lengthLignes - 1)

for (let j = 0; j < lengthColonnes; j++) {
  calcul = "";
  formule = formules[j];

  for (let i = 0; i < lengthLignes - 1; i++) {

    calcul += nombres[i][j] + formule;

  }
  reponse += eval(calcul.slice(0, -1));

}


console.log("Response :", reponse);
