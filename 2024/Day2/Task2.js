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


  const isLegal3 = (numbers,i,j) => {
    
    
  }


  const isLegal2 = (numbers) => {
    let reponse = 0;
    for (i = 0; i < numbers.length; i++) {
      let breakup = 0;
      let positif = 0;
      let negatif = 0;
      let valide = false;
      for (j = 0; j < numbers[i].length - 1; j++) {
        if (!isLegal(numbers[i][j], numbers[i][j + 1])) {
          breakup += 1;
        }
        if (numbers[i][j] > numbers[i][j + 1]) {
          positif += 1;
        } else {
          negatif += 1;
        }
        if (positif > 0 && negatif > 0) {
        }
        if (positif > 1 && negatif > 1) {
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

  console.log(isLegal2(numbersList));
});
