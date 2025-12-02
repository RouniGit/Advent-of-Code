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

calcul = 50;
response = 0;

for (let i = 0; i < lengthLignes; i++) {
  deplacement = Number(input[i].slice(1));
  switch (input[i][0]) {
    case "L":
      calcul = (100 + (calcul - deplacement)) % 100;
      break;
    case "R":
      calcul = (100 + (calcul + deplacement)) % 100;
      break;
  }
//   if (i < 30) console.log("calcul", calcul);
  if (calcul === 0) {
    response += 1;
  }
}

console.log("Response :", response);
