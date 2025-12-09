// marche pas

const fs = require("fs");

let input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim().split(",").map(Number));



const half = Math.ceil(input.length / 2);
// input = input.slice(0, half).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
input = input.slice(half).sort((a, b) => a[1] - b[1] || a[0] - b[0]);

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

reponse = 0;

const calculAir = (pointA, pointB) => {
  const absysse = Math.abs(pointA[0] - pointB[0]) + 1;
  const ordonnee = Math.abs(pointA[1] - pointB[1]) + 1;
  return absysse * ordonnee;
}

const comparePoints = (pointA, pointB) => {
  // En JavaScript, === compare les références des objets, pas leur contenu !  
  return pointA[0] === pointB[0] && pointA[1] === pointB[1];
}

const isCornerIncuded = (pointA, pointB) => {
  cornerC = [pointA[0], pointB[1]];
  cornerD = [pointB[0], pointA[1]];

  cornersAbsysse = [pointA[0], pointB[0]];
  cornersAbsysse = cornersAbsysse.sort((a, b) => a - b);

  cornersOrdonnee = [pointA[1], pointB[1]];
  cornersOrdonnee = cornersOrdonnee.sort((a, b) => a - b);


  return !!input.find((point) => {
    return (
      (point[0] >= cornersAbsysse[0] && point[0] <= cornersAbsysse[1]) &&
      (point[1] >= cornersOrdonnee[0] && point[1] <= cornersOrdonnee[1]) &&
      !((comparePoints(point, cornerC)) ||
        (comparePoints(point, cornerD)) ||
        (comparePoints(point, pointA)) ||
        (comparePoints(point, pointB))
      )
    );
  })
}


for (i = 0; i < lengthLignes; i++) {
  chekingPoint = input[i];
  maxCarre = 0;

  input.map((pointComparaison, index) => {
    if (index !== i && !isCornerIncuded(chekingPoint, pointComparaison)) {
      maxCarre = Math.max(maxCarre, calculAir(chekingPoint, pointComparaison));
    }
  });

  reponse = Math.max(reponse, maxCarre);
}


console.log("Réponse :", reponse);