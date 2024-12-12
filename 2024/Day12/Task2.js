const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

String.prototype.replaceAt = function (index, replacement) {
  return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

let tableau = [];
let matrice = [];

const chechCoins = (i, j, coin) => {
  switch (coin) {
    case "BD":
      return input[i][j] !== input[i + 1][j + 1];
    case "BG":
      return input[i][j] !== input[i + 1][j - 1];
    case "HD":
      return input[i][j] !== input[i - 1][j + 1];
    case "HG":
      return input[i][j] !== input[i - 1][j - 1];
  }
};

const isProche = () => {
  for (let k = 0; k < matrice.length; k++) {
    let bas = false;
    let droite = false;
    let gauche = false;
    let haut = false;
    const [i, j] = matrice[k];
    if (isInBoundary(i + 1, j) && input[i + 1][j] === input[i][j]) {
      if (tableau.some(([x, y]) => x === i + 1 && y === j)) {
        bas = true;
      } else {
        tableau.push([i + 1, j]);
        matrice.push([i + 1, j]);
        nombre++;
        bas = true;
      }
    }
    if (isInBoundary(i - 1, j) && input[i - 1][j] === input[i][j]) {
      if (tableau.some(([x, y]) => x === i - 1 && y === j)) {
        haut = true;
      } else {
        tableau.push([i - 1, j]);
        matrice.push([i - 1, j]);
        nombre++;
        haut = true;
      }
    }
    if (isInBoundary(i, j + 1) && input[i][j + 1] === input[i][j]) {
      if (tableau.some(([x, y]) => x === i && y === j + 1)) {
        droite = true;
      } else {
        tableau.push([i, j + 1]);
        matrice.push([i, j + 1]);
        nombre++;
        droite = true;
      }
    }
    if (isInBoundary(i, j - 1) && input[i][j - 1] === input[i][j]) {
      if (tableau.some(([x, y]) => x === i && y === j - 1)) {
        gauche = true;
      } else {
        tableau.push([i, j - 1]);
        matrice.push([i, j - 1]);
        nombre++;
        gauche = true;
      }
    }

    if (bas && droite) {
      if (chechCoins(i, j, "BD")) {
        coins += 1;
      }
    }
    if (bas && gauche) {
      if (chechCoins(i, j, "BG")) {
        coins += 1;
      }
    }
    if (haut && droite) {
      if (chechCoins(i, j, "HD")) {
        coins += 1;
      }
    }
    if (haut && gauche) {
      if (chechCoins(i, j, "HG")) {
        coins += 1;
      }
    }
    if (bas + droite + gauche + haut === 2 && !(bas && haut || droite && gauche)) {
      coins += 1;
    }
    if (bas + droite + gauche + haut === 1) {
      coins += 2;
    }
    if (bas + droite + gauche + haut === 0) {
      coins += 4;
    }
  }
};
let coins = 0;
let nombre = 0;
reponse = 0;
for (let i = 0; i < lengthLignes; i++) {
  for (let j = 0; j < lengthColonnes; j++) {
    if (tableau.some(([x, y]) => x === i && y === j)) {
    } else {
      tableau.push([i, j]);
      coins = 0;
      nombre = 1;
      matrice = [];
      matrice.push([i, j]);
      isProche();
      console.log(input[i][j], coins, nombre);
      reponse += coins * nombre;
    }
  }
}

console.log(reponse);
