const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8").trim();

const [pageOrderRaw, updateOrderRaw] = input.split("\n#").map((x) => x.trim());

const pageOrder = pageOrderRaw.split("\n").map((line) => line.trim().split("|").map(Number));

const updateOrder = updateOrderRaw.split("\n").map((line) => line.trim().split(",").map(Number));

let réponse = 0;
const value = require("./Task1.js");
const getMiddleNumber = (numbers) => {
  const i = Math.floor(numbers.length / 2);
  return numbers[i];
};

const comparePages = (a, b) => {
  for (const [left, right] of pageOrder) {
    if (a === left && b === right) {
      return -1;
    }
    if (a === right && b === left) {
      return 1;
    }
  }
  return 0;
};

for (let i = 0; i < updateOrder.length; i++) {
  let ligne = updateOrder[i];
  ligne.sort(comparePages);
  réponse += getMiddleNumber(ligne);
}

console.log("Réponse:", réponse);
console.log("Réponse:", value);
console.log("Réponse:", réponse-value);