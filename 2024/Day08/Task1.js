const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const AllCharactere = {};
const charCoordinates = {};

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let memoir = [...input];

for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    const char = input[y][x];
    if (char !== ".") {
      if (!AllCharactere[char]) {
        AllCharactere[char] = 0;
        charCoordinates[char] = [];
      }
      AllCharactere[char]++;
      charCoordinates[char].push([x, y]);
    }
  }
}

for (let i = 0; i < Object.keys(AllCharactere).length; i++) {
  const char = Object.keys(AllCharactere)[i];
  const coordinates = charCoordinates[char];
  for (let j = 0; j < coordinates.length; j++) {
    const [x, y] = coordinates[j];
    for (let h = 0; h < coordinates.length; h++) {
      if (coordinates[h] !== coordinates[j]) {
        const [x2, y2] = coordinates[h];
        const [dx, dy] = [x - x2, y - y2];

        let [rx, ry] = [x + dx, y + dy];
        let [rx2, ry2] = [x2 - dx, y2 - dy];

        let count = 2;
        while (isInBoundary(rx, ry)) {
          memoir[ry] = memoir[ry].replaceAt(rx, "#");
          [rx, ry] = [x + dx * count, y + dy * count];
          count++;
        }

        while (isInBoundary(rx2, ry2)) {
          memoir[ry2] = memoir[ry2].replaceAt(rx2, "#");
          [rx2, ry2] = [x2 - dx * count, y2 - dy * count];
          count++;
        }
      }
    }
  }
}

let countHashes = 0;
for (let i = 0; i < memoir.length; i++) {
  for (let j = 0; j < memoir[i].length; j++) {
    if (memoir[i][j] !== ".") {
      countHashes++;
    }
  }
}
console.log("Number of #:", countHashes);

// console.log("Memoir:", memoir);

fs.writeFileSync("reponse.txt", memoir.join("\n"), "utf8");
