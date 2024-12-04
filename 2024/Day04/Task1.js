const fs = require("fs");

const file = fs.readFileSync("input.txt", "utf8").replace(/\s/g, "");

const input = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((line) => line.trimEnd());

const lengthLignes = input[0].length;

let réponse = 0;
for (let i = 0; i < file.length; i++) {
  if (file[i] === "X") {
    if (file[i - 1] === undefined || file[i - 2] === undefined || file[i - 3] === undefined) {
    } else if (file[i - 1] === "M" && file[i - 2] === "A" && file[i - 3] === "S") {
      réponse++;
    }

    if (file[i + 1] === undefined || file[i + 2] === undefined || file[i + 3] === undefined) {
    } else if (file[i + 1] === "M" && file[i + 2] === "A" && file[i + 3] === "S") {
      réponse++;
    }

    if (file[i - lengthLignes] === undefined || file[i - 2 * lengthLignes] === undefined || file[i - 3 * lengthLignes] === undefined) {
    } else if (file[i - lengthLignes] === "M" && file[i - 2 * lengthLignes] === "A" && file[i - 3 * lengthLignes] === "S") {
      réponse++;
    }

    if (file[i + lengthLignes] === undefined || file[i + 2 * lengthLignes] === undefined || file[i + 3 * lengthLignes] === undefined) {
    } else if (file[i + lengthLignes] === "M" && file[i + 2 * lengthLignes] === "A" && file[i + 3 * lengthLignes] === "S") {
      réponse++;
    }

    if (file[i - lengthLignes - 1] === undefined || file[i - 2 * lengthLignes - 2] === undefined || file[i - 3 * lengthLignes - 3] === undefined) {
    } else if (file[i - lengthLignes - 1] === "M" && file[i - 2 * lengthLignes - 2] === "A" && file[i - 3 * lengthLignes - 3] === "S") {
      réponse++;
    }

    if (file[i + lengthLignes - 1] === undefined || file[i + 2 * lengthLignes - 2] === undefined || file[i + 3 * lengthLignes - 3] === undefined) {
    } else if (file[i + lengthLignes - 1] === "M" && file[i + 2 * lengthLignes - 2] === "A" && file[i + 3 * lengthLignes - 3] === "S") {
      réponse++;
    }

    if (file[i - lengthLignes + 1] === undefined || file[i - 2 * lengthLignes + 2] === undefined || file[i - 3 * lengthLignes + 3] === undefined) {
    } else if (file[i - lengthLignes + 1] === "M" && file[i - 2 * lengthLignes + 2] === "A" && file[i - 3 * lengthLignes + 3] === "S") {
      réponse++;
    }
    if (file[i + lengthLignes + 1] === undefined || file[i + 2 * lengthLignes + 2] === undefined || file[i + 3 * lengthLignes + 3] === undefined) {
    } else if (file[i + lengthLignes + 1] === "M" && file[i + 2 * lengthLignes + 2] === "A" && file[i + 3 * lengthLignes + 3] === "S") {
      réponse++;
    }
  }
}
console.log(réponse);
