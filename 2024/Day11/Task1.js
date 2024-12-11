const fs = require("fs");
const { get } = require("http");

let input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split(" ")
  .map((x) => x.trim());

let intput = input.map((x) => parseInt(x, 10));

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let lengthLignes = input.length;

let newIntput = [];

let newInput = [];

const getNewInput = (string) => {
  const mid = Math.floor(string.length / 2);
  const left = parseInt(string.substring(0, mid));
  const right = parseInt(string.substring(mid));
  return [left, right];
};

for (let j = 1; j < 76; j++) {
  for (let i = 0; i < lengthLignes; i++) {
    if (intput[i] === 0) {
      newIntput.push(1);
    } else if (input[i].length % 2 === 0) {
      [x, y] = getNewInput(input[i]);
      newIntput.push(x);
      newIntput.push(y);
    } else {
      newIntput.push(intput[i] * 2024);
    }
  }
  newInput = newIntput.map(String);
  intput = [...newIntput];
  input = [...newInput];
  lengthLignes = input.length;
  newIntput = [];
  newInput = [];
  console.log(j);
}

console.log(input.length);
