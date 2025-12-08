const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim().split(",").map(Number));

const lengthLignes = input.length;

reponse = 0;

places = [];

for (i = 0; i < lengthLignes; i++) {

  point = input[i];

  vecteur = [Infinity, -1];

  input.map((pointComparaison, index) => {
    if (index !== i) {
      euclideanDistance = ([
        Math.sqrt(
          (point[0] - pointComparaison[0]) ** 2 +
          (point[1] - pointComparaison[1]) ** 2 +
          (point[2] - pointComparaison[2]) ** 2
        ),
        index
      ]);

      if (vecteur[0] > euclideanDistance[0]) {
        vecteur = euclideanDistance;
      }
    }
  });

  vecteur.sort((a, b) => a[0] - b[0]);

  places.push([vecteur[0], vecteur[1], i]);

}
places.sort((a, b) => a[0] - b[0]);

circuits = [];

alreadyDone = [];

const isalreadyDone = (index1, index2) => {
  return alreadyDone.find((element => (element[0] === index1 && element[1] === index2) || (element[0] === index2 && element[1] === index1)));
}

circuitsNumber = 716;

for (j = 0; j < circuitsNumber; j++) {
  console.log("Circuit n° :", j + 1);

  if (isalreadyDone(places[j][1], places[j][2])) {
    circuitsNumber++;
    continue
  }
  alreadyDone.push([places[j][1], places[j][2]]);

  circuits.forEach((circuit) => {
    if (circuit.map((x) => x === places[j][1]).includes(true)) {
      circuit.push(places[j][2]);
    } else if (circuit.map((x) => x === places[j][2]).includes(true)) {
      circuit.push(places[j][1]);
    }

  });
  circuits.push([places[j][2], places[j][1]]);

}

circuits.sort((a, b) => b.length - a.length);

reponse = input[places[places.length - 1][1]][0] * input[places[places.length - 1][2]][0];


console.log("Réponse :", reponse);