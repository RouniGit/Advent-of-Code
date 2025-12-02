const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8").trim();

const [mapRaw, direction] = input.split("\r\n\r\n").map((x) => x.trim());

let map = mapRaw.split("\n").map((line) => line.trim().split("|").map(String));

const lengthDirection = direction.length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let x = 0;
let y = 0;
for (let row = 0; row < map.length; row++) {
  const line = map[row][0];
  const col = line.indexOf("@");
  x = row;
  y = col;
  if (col !== -1) {
    break;
  }
}
let nombre = 0;

console.log(map);
const replaceO = (i, j, direction) => {
  switch (direction) {
    case "<":
      if (map[i][0][j - 1] === "#") {
        return false;
      } else {
        if (map[i][0][j - 1] === "O") {
          nombre++;
          return replaceO(i, j - 1, "<");
        } else if (map[i][0][j - 1] === ".") {
          map[i][0] = map[i][0].replaceAt(j - 1, "O");
          map[i][0] = map[i][0].replaceAt(j - 1 + nombre, "@");
          return true;
        }
      }
      break;
    case "^":
      if (map[i - 1][0][j] === "#") {
        return false;
      } else {
        if (map[i - 1][0][j] === "O") {
          nombre++;
          return replaceO(i - 1, j, "^");
        } else if (map[i - 1][0][j] === ".") {
          map[i - 1][0] = map[i - 1][0].replaceAt(j, "O");
          map[i - 1 + nombre] = map[i - 1 + nombre][0].replaceAt(j, "@");
          return true;
        }
      }
      break;
    case ">":
      if (map[i][0][j + 1] === "#") {
        return false;
      } else {
        if (map[i][0][j + 1] === "O") {
          nombre++;
          return replaceO(i, j + 1, ">");
        } else if (map[i][0][j + 1] === ".") {
          map[i][0] = map[i][0].replaceAt(j + 1, "O");
          map[i][0] = map[i][0].replaceAt(j + 1 - nombre, "@");
          return true;
        }
      }
      break;
    case "v":
      if (map[i + 1][0][j] === "#") {
        return false;
      } else {
        if (map[i + 1][0][j] === "O") {
          nombre++;
          return replaceO(i + 1, j, "v");
        } else if (map[i + 1][0][j] === ".") {
          map[i + 1][0] = map[i + 1][0].replaceAt(j, "O");
          map[i + 1 - nombre][0] = map[i + 1 - nombre][0].replaceAt(j, "@");
          return true;
        }
      }
      break;
  }
};
for (let i = 0; i < lengthDirection; i++) {
  const currentDirection = direction[i];
  nombre = 0;


  switch (currentDirection) {
    case "<":
      switch (map[x][0][y - 1]) {
        case ".":
          map[x][0] = map[x][0].replaceAt(y, ".");
          y = y - 1;
          map[x][0] = map[x][0].replaceAt(y, "@");
          break;
        case "O":
          const boul = replaceO(x, y, "<");
          if (boul) {
            map[x][0] = map[x][0].replaceAt(y, ".");
            y = y - 1;
          }
          break;
      }
      break;
    case "^":
      switch (map[x - 1][0][y]) {
        case ".":
          map[x][0] = map[x][0].replaceAt(y, ".");
          x = x - 1;
          map[x][0] = map[x][0].replaceAt(y, "@");
          break;
        case "O":
          const boul = replaceO(x, y, "^");
          if (boul) {
            map[x][0] = map[x][0].replaceAt(y, ".");
            x = x - 1;
          }
          break;
      }
      break;
    case ">":
      switch (map[x][0][y + 1]) {
        case ".":
          map[x][0] = map[x][0].replaceAt(y, ".");
          y = y + 1;
          map[x][0] = map[x][0].replaceAt(y, "@");
          break;
        case "O":
          const boul = replaceO(x, y, ">");
          if (boul) {
            map[x][0] = map[x][0].replaceAt(y, ".");
            y = y + 1;
          }
          break;
      }
      break;
    case "v":
      switch (map[x + 1][0][y]) {
        case ".":
          map[x][0] = map[x][0].replaceAt(y, ".");
          x = x + 1;
          map[x][0] = map[x][0].replaceAt(y, "@");
          break;
        case "O":
          const boul = replaceO(x, y, "v");
          if (boul) {
            map[x][0] = map[x][0].replaceAt(y, ".");
            x = x + 1;
          }
          break;
      }
      break;
  }
}

let réponse = 0;

for (let i = 0; i < map.length; i++) {
  for (let j = 0; j < map[i][0].length; j++) {
    if (map[i][0][j] === "O") {
      réponse += i * 100 + j;
    }
  }
}

console.log(map);
console.log(réponse);
