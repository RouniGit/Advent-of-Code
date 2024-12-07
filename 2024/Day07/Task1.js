const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const result = [];
const numbersCalcul = [];

input.forEach((line) => {
  const [res, nums] = line.split(":");
  result.push(parseInt(res.trim(), 10));
  numbersCalcul.push(nums.trim().split(" ").map(Number));
});

const lengthResult = result.length;
const lengthNumbers = numbersCalcul.length;

let réponse = 0;

for (let i = 0; i < lengthResult; i++) {
  const resultat = result[i];
  let calculation = [numbersCalcul[i][0] + numbersCalcul[i][1], numbersCalcul[i][0] * numbersCalcul[i][1], parseInt(`${numbersCalcul[i][0]}${numbersCalcul[i][1]}`)];
  for (let k = 2; k < numbersCalcul[i].length; k++) {
    calculation = [...calculation, ...calculation, ...calculation];
    const nombre = numbersCalcul[i][k];
    for (let l = 0; l < calculation.length / 3; l++) {
      calculation[l] += nombre;
      calculation[l + calculation.length / 3] *= nombre;
      calculation[l + (calculation.length * 2) / 3] = parseInt(`${calculation[l + (calculation.length * 2) / 3]}${nombre}`);
    }
  }
  // console.log("Calculation:", calculation);
  if (calculation.includes(resultat)) {
    réponse += resultat;
  }
}

console.log("Result:", réponse);
