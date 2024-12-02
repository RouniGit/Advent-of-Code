const fs = require("fs");
fs.readFile("Task2.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err);
    return;
  }
  const lines = data.trim().split("\n");
  const numbersList = lines.map((line) =>
    line
      .trim()
      .split(" ")
      .map((num) => parseInt(num, 10))
  );
  const isLegal = (level1, level2) => {
    if (Math.abs(level1 - level2) > 0 && Math.abs(level1 - level2) < 4) {
      return true;
    } else {
      return false;
    }
  };

  const isLegal2 = (numbers) => {
    let reponse = 0;
    for (i = 0; i < numbers.length; i++) {
      let breakup = 0;
      let positif = 0;
      let negatif = 0;
      let valide = false;
      for (j = 0; j < numbers[i].length - 1; j++) {
        if (!isLegal(numbers[i][j], numbers[i][j + 1])) {
          break;
        }
        if (numbers[i][j] > numbers[i][j + 1]) {
          positif += 1;
        } else {
          negatif += 1;
        }
        if (positif > 0 && negatif > 0) {
          break;
        }
        if (breakup > 1) {
          break;
        }
        if (j === numbers[i].length - 2) {
          valide = true;
        }
      }
      if (valide) {
        reponse += 1;
      }
    }
    return reponse;
  };

  const isLegal3 = (numbers) => {
    let vraireponse = 0;
    for (let h = 0; h < numbers.length; h++) {
      const reponse = isLegal2([numbersList[h]]);
      if (reponse === 0) {
        for (let k = 0; k < numbers[h].length; k++) {
          const list = [...numbers[h]];
          list.splice(k, 1);
          console.log(list);
          const maybereponce = isLegal2([list]);
          if (maybereponce > 0) {
            vraireponse += 1;
            break;
          }
        }
      } else {
        vraireponse += 1;
      }
    }
    return vraireponse;
  };
  console.log(isLegal3(numbersList));
});
