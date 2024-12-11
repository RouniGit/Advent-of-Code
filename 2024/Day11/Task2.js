const fs = require("fs");

let input = fs.readFileSync("input.txt", "utf8").trim().split(" ").map(Number);

const getNewInput = (string) => {
  const mid = Math.floor(string.length / 2);
  const left = parseInt(string.substring(0, mid), 10);
  const right = parseInt(string.substring(mid), 10);
  return [left, right];
};

const processInput = (input, iterations) => {
  let currentInput = input;
  let lengthLignes = currentInput.length;

  for (let j = 1; j <= iterations; j++) {
    const newIntput = [];

    for (let i = 0; i < lengthLignes; i++) {
      const value = currentInput[i];
      if (value === 0) {
        newIntput.push(1);
      } else if (value.toString().length % 2 === 0) {
        const [x, y] = getNewInput(value.toString());
        newIntput.push(x, y);
      } else {
        newIntput.push(value * 2024);
      }
    }

    currentInput = newIntput;
    lengthLignes = currentInput.length;

    console.log(j);
  }

  return currentInput;
};

const iterations = 25;
const result = processInput(input, iterations);

console.log("Final length:", result.length);
