const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\r\n");

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};
reponse = 0;

formules = (input[lengthLignes - 1]).split(" ").filter(Boolean);

nombres = input.slice(0, lengthLignes - 1)

newNombres = [];

const getNombreVertical = (nombres, indice) => {
  length = nombres.length;
  let nombre = "";

  for (let i = 0; i < length; i++) {
    if (nombres[i][indice] === undefined) {
      return nombre;
    }
    nombre += nombres[i][indice];
  }
  return nombre;

}

const getNombresVerticaux = (nombres) => {
  longueur = nombres[0].length;
  retour = [];

  for (let i = 0; i < longueur; i++) {
    retour = [...retour, getNombreVertical(nombres, i)];
  }
  return retour;


}

for (let j = 0; j < lengthColonnes; j++) {
  nombresColonne = [];

  for (let k = 0; k < lengthLignes - 1; k++) {
    nombresColonne = [...nombresColonne, nombres[k][j]];
  }

  newNombres = [...newNombres, nombresColonne];
}

console.log("Nombres :", getNombresVerticaux(nombres));
const verticals = getNombresVerticaux(nombres);

let grouped = [];
let current = [];

for (const str of verticals) {
  if (str.trim() === "") {
    if (current.length > 0) {
      grouped.push(current);
      current = [];
    }
  } else {
    current.push(str.trim());
  }
}
if (current.length > 0) {
  grouped.push(current);
}

for (let j = 0; j < grouped.length; j++) {
  calcul = "";
  formule = formules[j];
  liste = grouped[j];

  for (let i = 0; i < liste.length; i++) {

    calcul += liste[i] + formule;
  }


  reponse += eval(calcul.slice(0, -1));

}

console.log("Response :", reponse);
