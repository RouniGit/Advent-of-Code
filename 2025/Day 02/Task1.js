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
  for (let j = input[i][0]; j < input[i][1] + 1; j++) {
    len = String(j).length;
    fin = String(j).slice(len / 2);
    debut = String(j).slice(0, len / 2);
    if (fin == debut) {
      reponse += j;
    }
  }
}

console.log("Response :", reponse);
