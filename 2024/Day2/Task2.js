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

  const isLegal3 = (numbers, i, j) => {
    if (numbers[i][j + 1] === numbers[i][j]) {
      return 1;
    }
    if (numbers[i][j + 2] === undefined) {
      return 1;
    }
    if (numbers[i][j - 1] === undefined) {
      return 0;
    }
    if (numbers[i][j - 2] === undefined) {
      if (
        !isLegal(numbers[i][j - 1], numbers[i][j + 1]) &&
        (!isLegal(numbers[i][j], numbers[i][j + 2]) ||
          !(numbers[i][j + 2] > numbers[i][j + 1] && numbers[i][j + 1] > numbers[i][j]) ||
          !(numbers[i][j + 2] < numbers[i][j + 1] && numbers[i][j + 1] < numbers[i][j]))
      ) {
        return 2;
      }
    } else if (
      (!isLegal(numbers[i][j - 1], numbers[i][j + 1]) ||
        !(numbers[i][j - 2] > numbers[i][j - 1] && numbers[i][j - 1] > numbers[i][j + 1]) ||
        !(numbers[i][j - 2] < numbers[i][j - 1] && numbers[i][j - 1] < numbers[i][j + 1])) &&
      (!isLegal(numbers[i][j], numbers[i][j + 2]) ||
        !(numbers[i][j + 2] > numbers[i][j + 1] && numbers[i][j + 1] > numbers[i][j]) ||
        !(numbers[i][j + 2] < numbers[i][j + 1] && numbers[i][j + 1] < numbers[i][j]))
    ) {
      return 2;
    }

    if (
      !isLegal(numbers[i][j - 1], numbers[i][j + 1]) ||
      !(numbers[i][j - 2] > numbers[i][j - 1] && numbers[i][j - 1] > numbers[i][j + 1]) ||
      !(numbers[i][j - 2] < numbers[i][j - 1] && numbers[i][j - 1] < numbers[i][j + 1])
    ) {
      return 1;
    }

    if (isLegal(numbers[i][j], numbers[i][j + 2]) && isLegal(numbers[i][j + 1], numbers[i][j + 2])) {
      if (numbers[i][j + 3] === undefined) {
        return 1;
      }
      if (numbers[i][j + 3] > numbers[i][j + 2] && numbers[i][j + 2] > numbers[i][j]) {
        return 1;
      }
      if (numbers[i][j + 3] > numbers[i][j + 2] && numbers[i][j + 2] > numbers[i][j + 1]) {
        return 0;
      }
      if (numbers[i][j + 3] < numbers[i][j + 2] && numbers[i][j + 2] < numbers[i][j]) {
        return 1;
      }
      if (numbers[i][j + 3] < numbers[i][j + 2] && numbers[i][j + 2] < numbers[i][j + 1]) {
        return 0;
      }
    } else if (isLegal(numbers[i][j], numbers[i][j + 2])) {
      return 1;
    } else if (isLegal(numbers[i][j + 1], numbers[i][j + 2])) {
      return 0;
    } else {
      return 2;
    }
  };

  const isLegal2 = (numbers) => {
    let reponse = 0;
    for (i = 0; i < numbers.length; i++) {
      let breakup = 0;
      let breakout = 0;
      let positif = 0;
      let negatif = 0;
      let valide = false;
      for (j = 0; j < numbers[i].length - 1; j++) {
        if (!isLegal(numbers[i][j], numbers[i][j + 1])) {
          const a = isLegal3(numbers, i, j);
          if (a === 2) {
            breakup += 1;
            break;
          }
          numbers[i].splice(j + a, 1);
          breakup += 1;
        }
        if (numbers[i][j] > numbers[i][j + 1]) {
          positif += 1;
        } else {
          negatif += 1;
        }
        if (positif > 0 && negatif > 0 && breakout === 0) {
          breakout += 1;
          const a = isLegal3(numbers, i, j);
          if (a === 2) {
            breakup += 1;
            break;
          }
          numbers[i].splice(j + a, 1);
          breakup += 1;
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
