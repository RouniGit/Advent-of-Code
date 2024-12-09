const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8").trim();

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let filesystem = [];

for (let i = 0; i < Math.floor(input.length / 2) + 1; i++) {
  for (let j = 0; j < parseInt(input[i * 2]); j++) {
    filesystem.push(i) * input[i * 2];
  }
  if (!(i * 2 + 1 >= input.length)) {
    for (let j = 0; j < parseInt(input[i * 2 + 1]); j++) {
      filesystem.push(".") * input[i * 2 + 1];
    }
  }
}

let minus = 0;

let checksum = [];

let length = filesystem.length;

const dotCount = filesystem.filter((char) => char === ".").length;

const lengthNumber = filesystem.length - dotCount;
for (let h = 0; h < lengthNumber; h++) {
  if (filesystem[h] == ".") {
    minus++;
    while (filesystem[filesystem.length - minus] == ".") {
      minus++;
      length -= 1;
    }
    length -= 1;
    checksum.push(filesystem[filesystem.length - minus]);
  } else {
    checksum.push(filesystem[h]);
  }
}

let reponse = 0;
for (let k = 0; k < checksum.length; k++) {
  reponse += checksum[k] * k;
}
// console.log(input);
// console.log(filesystem.length-dotCount);
// console.log(filesystem);
// console.log(checksum);
console.log(reponse);

