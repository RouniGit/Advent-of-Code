const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8").trim();

const [pageOrderRaw, updateOrderRaw] = input.split("\n#").map((x) => x.trim());

const pageOrder = pageOrderRaw.split("\n").map((line) => line.trim().split("|").map(Number));

const updateOrder = updateOrderRaw.split("\n").map((line) => line.trim().split(",").map(Number));

// console.log("Page Order:", pageOrder);
// console.log("Update Order:", updateOrder);

let réponse = 0;

const getMiddleNumber = (numbers) => {
  const i = Math.floor(numbers.length / 2);
  return numbers[i];
};

for (let i = 0; i < updateOrder.length; i++) {
  let problem = 0;
  for (let j = 0; j < updateOrder[i].length; j++) {
    for (let h = 0; h < pageOrder.length; h++) {
      if (pageOrder[h][0] === updateOrder[i][j]) {
        for (let k = j - 1; k >= 0; k--) {
          if (pageOrder[h][1] === updateOrder[i][k]) {
            problem = 1;
            break;
          }
        }
      } else if (pageOrder[h][1] === updateOrder[i][j]) {
        for (let k = j + 1; k < updateOrder[i].length; k++) {
          if (pageOrder[h][0] === updateOrder[i][k]) {
            problem = 1;
            break;
          }
        }
      }
    }
  }
  if (problem === 0) {
    réponse += getMiddleNumber(updateOrder[i]);
  }
}

// console.log("Réponse:", réponse);
module.exports = réponse;