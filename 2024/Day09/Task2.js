const fs = require("fs");
const { performance } = require("perf_hooks");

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

const checkpoint = (j, nombre, meltingpot) => {
  let pointnumber = 0;
  for (let i = 0; i < j; i++) {
    if (meltingpot[i] === ".") {
      pointnumber++;
      if (pointnumber === nombre) {
        return i - nombre + 1;
      }
    } else {
      pointnumber = 0;
    }
  }
  return 0;
};

let meltingpot = [...filesystem];
let nombreid = 1;
for (let i = meltingpot.length - 1; i > 0; i--) {
  if (meltingpot[i] === ".") {
    nombreid = 1;
  } else {
    if (meltingpot[i] === meltingpot[i - 1]) {
      nombreid++;
    } else {
      const position = checkpoint(i, nombreid, meltingpot);
      if (position !== 0) {
        for (let j = 0; j < nombreid; j++) {
          meltingpot[j + position] = meltingpot[i];
          meltingpot[i + nombreid - j - 1] = ".";
        }
      }
      nombreid = 1;
    }
  }
}

checksum = 0;

for (let i = 0; i < meltingpot.length; i++) {
  if (meltingpot[i] === ".") {
  } else checksum += meltingpot[i] * i;
}

// console.log(meltingpot);
// console.log(filesystem);
console.log(checksum);
const start = performance.now();

// Your existing code here

const end = performance.now();
const executionTime = end - start;

console.log(`Checksum: ${checksum}`);
console.log(`Execution time: ${executionTime} milliseconds`);
