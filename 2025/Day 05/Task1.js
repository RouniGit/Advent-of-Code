const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

reponse = 0;

[ranges, Ids] = input.map(line => line.split("\n"));

ranges = ranges.map(range => range.split("-").map(Number));
Ids = Ids.map(Number);

for (let j = 0; j < Ids.length; j++) {
  for (let i = 0; i < ranges.length; i++) {
    if (Ids[j] >= ranges[i][0] && Ids[j] <= ranges[i][1]) {
      reponse += 1;
      break;
    }
  }

}

console.log("Response :", reponse);
