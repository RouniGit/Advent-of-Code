const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((x) => x.trim().split(",").map(Number));

const lengthLignes = input.length;

reponse = 0;

places = [];

numbersOfPairs = 1000;

vecteur = [];
for (i = 0; i < lengthLignes; i++) {

  point = input[i];

  input.map((pointComparaison, index) => {
    if (index !== i) {
      let euclideanDistance = ([
        Math.sqrt(
          (point[0] - pointComparaison[0]) ** 2 +
          (point[1] - pointComparaison[1]) ** 2 +
          (point[2] - pointComparaison[2]) ** 2
        ),
        index, i
      ]);

      vecteur.push(euclideanDistance);

      vecteur.sort((a, b) => a[0] - b[0]);

      vecteur = vecteur.slice(0, numbersOfPairs * 2);

    }
  });


}

places.push(vecteur);
places.sort((a, b) => a[0] - b[0]);

places = places.flat();

places = places.filter((_, idx) => idx % 2 === 0).map((x) => [x[0], x[1], x[2]]);

pairs = places.map((x) => [x[1], x[2]]);

pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

circuitsFound = [];

const findPairs = (index1, index2) => {
  for (let m = 0; m < circuitsFound.length; m++) {
    if (circuitsFound[m].includes(index1) && circuitsFound[m].includes(index2)) {
      return true;
    }
    if (circuitsFound[m].includes(index1)) {
      circuitsFound[m].push(index2);
      return true;
    }
    if (circuitsFound[m].includes(index2)) {
      circuitsFound[m].push(index1);
      return true;
    }
  }
  return false;
}

for (k = 0; k < pairs.length; k++) {

  elementaire = []

  circuitsFound.find((element) => {
    if (element.includes(pairs[k][0])) { elementaire = [...elementaire, element] }
  });

  circuitsFound.find((element) => {
    if (element.includes(pairs[k][1])) { elementaire = [...elementaire, element] };
  })

  if (elementaire.length > 1 && elementaire[0] !== elementaire[1]) {
    circuitsFound = circuitsFound.filter((element) => element !== elementaire[0] && element !== elementaire[1]);
    circuitsFound.push([...new Set([...elementaire[0], ...elementaire[1]])]);
    continue;
  }

  if (circuitsFound.find((element) => element.includes(pairs[k][0]) && element.includes(pairs[k][1]))) {
    continue;
  }

  if (findPairs(pairs[k][0], pairs[k][1])) {
    continue;
  }
  circuitsFound.push([pairs[k][0], pairs[k][1]]);
}

circuitsFound.sort((a, b) => b.length - a.length);

reponse = circuitsFound[0].length * circuitsFound[1].length * circuitsFound[2].length;

console.log("Réponse :", reponse);