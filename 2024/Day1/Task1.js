const fs = require("fs");

fs.readFile("Task1.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err);
    return;
  }

  const lines = data.trim().split("\n");

  const leftColumn = [];
  const rightColumn = [];

  lines.forEach((line) => {
    const [left, right] = line.trim().split(/\s+/);
    leftColumn.push(parseInt(left, 10));
    rightColumn.push(parseInt(right, 10));
  });

  leftColumn.sort((a, b) => a - b);
  rightColumn.sort((a, b) => a - b);

  let d = 0;


  for (let i = 0; i < leftColumn.length; i++) {
    let c = 0;
    for (let j = 0; j < rightColumn.length; j++) {
      if (leftColumn[i] === rightColumn[j]) {
        c++;
      }
    }

    d += leftColumn[i] * c;
  }

  console.log(d);
});
