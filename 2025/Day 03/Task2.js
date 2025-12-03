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
reponse = 0;

max = 12;

const banksToBanks = (banks, stop) => {
  stop += 1;
  joltage = 0;

  for (let j = 0; j < banks.length - (max - stop); j++) {
    if (joltage < parseInt(banks[j])) {
      joltage = parseInt(banks[j]);
      newBanks = banks.slice(j + 1);
    }
  }
  résultat = résultat + String(joltage);

  if (stop === max) {
    console.log("Résultat partiel :", résultat);
    return;
  }
  banksToBanks(newBanks, stop);
};

for (let i = 0; i < lengthLignes; i++) {
  résultat = "";
  banksToBanks(input[i], 0);
  reponse += parseInt(résultat);
}

console.log("Response :", reponse);
