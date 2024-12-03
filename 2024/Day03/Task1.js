const fs = require("fs");

const file = fs.readFileSync("code.txt", "utf8");

const instructionPattern = /mul\((\d{1,3}),(\d{1,3})\)|do\(\)|don't\(\)/g;

let isEnabled = true;
let sum = 0;

let match;

while ((match = instructionPattern.exec(file)) !== null) {
    if (match[0] === "do()") {
        isEnabled = true;
    } else if (match[0] === "don't()") {
        isEnabled = false;
    } else if (isEnabled && match[1] && match[2]) {
        const x = parseInt(match[1], 10);
        const y = parseInt(match[2], 10);
        sum += x * y;
    }
}

console.log(sum);
