const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim().split(",").map(Number));

const lengthLignes = input.length;

const calculAir = (pointA, pointB) => {
  const absysse = Math.abs(pointA[0] - pointB[0]) + 1;
  const ordonnee = Math.abs(pointA[1] - pointB[1]) + 1;
  return absysse * ordonnee;
}

reponse = 0;

for (i = 0; i < lengthLignes; i++) {
  chekingPoint = input[i];

  maxCarre = 0;
  input.map((pointComparaison, index) => {
    if (index !== i) {
      maxCarre = Math.max(maxCarre, calculAir(chekingPoint, pointComparaison));
    }
  });

  reponse = Math.max(reponse, maxCarre);
}

console.log("Réponse :", reponse);