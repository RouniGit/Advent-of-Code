const fs = require("fs");
const input = fs.readFileSync("input.txt", "utf-8").trim().split(" ").map(Number);

const memory = {};

function solve(stone, blinks) {
  if (blinks === 0) {
    return 1;
  } else if (memory.hasOwnProperty(`${stone},${blinks}`)) {
    return memory[`${stone},${blinks}`];
  } else if (stone === 0) {
    const val = solve(1, blinks - 1);
    memory[`${stone},${blinks}`] = val;
    return val;
  } else {
    const strStone = stone.toString();
    let val;

    if (strStone.length % 2 === 0) {
      const mid = strStone.length / 2;
      const left = parseInt(strStone.slice(0, mid), 10);
      const right = parseInt(strStone.slice(mid), 10);
      val = solve(left, blinks - 1) + solve(right, blinks - 1);
    } else {
      val = solve(stone * 2024, blinks - 1);
    }

    memory[`${stone},${blinks}`] = val;
    return val;
  }
}

const result25 = input.reduce((sum, stone) => sum + solve(stone, 25), 0);
const result75 = input.reduce((sum, stone) => sum + solve(stone, 75), 0);

console.log(result25);
console.log(result75);
