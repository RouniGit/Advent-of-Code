const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const groupedData = input.reduce(
  (acc, line) => {
    if (line === "") {
      acc.push([]);
    } else {
      const numbers = line.match(/-?\d+/g).map(Number);
      acc[acc.length - 1].push(numbers);
    }
    return acc;
  },
  [[]]
);

const solveLinearEquations = (a1, b1, c1, a2, b2, c2) => {
  const determinant = a1 * b2 - a2 * b1;

  const x = (c1 * b2 - c2 * b1) / determinant;
  const y = (a1 * c2 - a2 * c1) / determinant;

  return { x, y };
};

let reponse = 0;
for (let i = 0; i < groupedData.length; i++) {
  const [a1, b1] = groupedData[i][0];
  const [a2, b2] = groupedData[i][1];
  let [c3, c4] = groupedData[i][2];
  const c1 = c3 + 10000000000000;
  const c2 = c4 + 10000000000000;

  const result = solveLinearEquations(a1, a2, c1, b1, b2, c2);
  if (Number.isInteger(result.x) && Number.isInteger(result.y)) {
    reponse += result.x * 3 + result.y;
  }
}
console.log(reponse);
