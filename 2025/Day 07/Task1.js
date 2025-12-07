const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

reponse = 0;

debut = input[0].indexOf('S');

console.log(debut);

path = [debut];

for (let i = 1; i < lengthLignes; i++) {
  newPath = path;
  for (let j = 0; j < lengthColonnes; j++) {
    if (input[i][j] === '^') {
      for (let k = 0; k < newPath.length; k++) {
        if (newPath[k] === j) {
          newPath[k] = j - 1;
          newPath.push(j + 1);
          newPath.sort((a, b) => a - b);
          newPath = [...new Set(newPath)];
          path = newPath.filter((value, index, self) => self.indexOf(value) === index);
          reponse += 1;
        }
      }
    }

  }
}

console.log("Response :", reponse);
