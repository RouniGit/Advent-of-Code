const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

calcul = 50;
response = 0;

const howManyPassZero = (value, isZero) => {
  passZero = Math.floor(Math.abs(value) / 100);
  if (!isZero && value <= 0) {
    passZero += 1;
  }
  return passZero;
};

for (let i = 0; i < lengthLignes; i++) {
  deplacement = Number(input[i].slice(1));
  switch (input[i][0]) {
    case "L":
      response += howManyPassZero(calcul - deplacement, calcul === 0);
      calcul = (100 + ((calcul - deplacement) % 100)) % 100;

      break;
    case "R":
      response += howManyPassZero(calcul + deplacement, calcul === 0);
      calcul = (100 + ((calcul + deplacement) % 100)) % 100;

      break;
  }
}

console.log("Response :", response);
