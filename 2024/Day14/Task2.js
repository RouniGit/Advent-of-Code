const fs = require("fs");
const { createCanvas } = require("canvas");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => {
    return line.match(/-?\d+(\.\d+)?/g).map(Number);
  });

const wides = 101;
const tall = 103;

for (let i = 5000; i < 8000; i++) {
  let numero = i;
  let tableau = [];

  for (let i = 0; i < input.length; i++) {
    const [x1, y1, x2, y2] = input[i];
    tableau.push([(wides * numero + x1 + x2 * numero) % wides, (tall * numero + y1 + y2 * numero) % tall]);
  }
  let matrix = new Array(tall).fill(".").map(() => new Array(wides).fill("."));

  for (let i = 0; i < tableau.length; i++) {
    if (matrix[tableau[i][1]][tableau[i][0]] !== ".") {
      matrix[tableau[i][1]][tableau[i][0]] += 1;
    } else {
      matrix[tableau[i][1]][tableau[i][0]] = 1;
    }
  }

  const width = 101;
  const height = 103;
  const pixelSize = 10;

  const canvas = createCanvas(width * pixelSize, height * pixelSize);
  const ctx = canvas.getContext("2d");
  const backgroundColor = "black";
  const pointColor = "white";

  const drawMatrix = (matrix) => {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, width * pixelSize, height * pixelSize);

    for (let y = 0; y < matrix.length; y++) {
      for (let x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x] !== ".") {
          ctx.fillStyle = pointColor;
          ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
        }
      }
    }
  };

  drawMatrix(matrix);

  const out = fs.createWriteStream(`PNG/matrix${numero}.png`);
  const stream = canvas.createPNGStream();
  stream.pipe(out);
}
