const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => {
    return line.match(/-?\d+(\.\d+)?/g).map(Number);
  });

const wides = 101;
const tall = 103;

let tableau = [];

for (let i = 0; i < input.length; i++) {
  const [x1, y1, x2, y2] = input[i];
  tableau.push([(wides * 100 + x1 + x2 * 100) % wides, (tall * 100 + y1 + y2 * 100) % tall]);
}

console.log(tableau);

let BD = 0,
  BG = 0,
  HD = 0,
  HG = 0;
for (let i = 0; i < tableau.length; i++) {
  const midX = Math.floor(wides / 2);
  const midY = Math.floor(tall / 2);
  if (tableau[i][0] < midX && tableau[i][1] < midY) {
    HG++;
  }
  if (tableau[i][0] < midX && tableau[i][1] > midY) {
    BG++;
  }
  if (tableau[i][0] > midX && tableau[i][1] < midY) {
    HD++;
  }
  if (tableau[i][0] > midX && tableau[i][1] > midY) {
    BD++;
  }
}
console.log(HG, HD, BG, BD);
console.log(BD * BG * HD * HG);
