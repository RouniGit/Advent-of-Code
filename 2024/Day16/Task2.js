const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((line) => line.split(""));

const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

const chemin = (input) => {
  let startPosition = [0, 0, 0];
  let endPosition = [0, 0];

  input.forEach((row, y) =>
    row.forEach((value, x) => {
      if (value == "#") {
        return;
      }
      if (value == "S") {
        startPosition = [x, y, 0];
      }
      if (value == "E") {
        endPosition = [x, y];
      }
      input[y][x] = ".";
    })
  );

  const findAllMinPaths = (startPosition, endPosition) => {
    let stack = [{ position: startPosition, path: [], cost: 0 }];
    let current;
    let seenPositions = {};
    let validPaths = [];
    let minCost = Infinity;

    while (stack.length > 0 && (current = stack.shift())) {
      current.path.push(current.position[0] + "|" + current.position[1]);

      if (current.position[0] == endPosition[0] && current.position[1] == endPosition[1]) {
        if (current.cost < minCost) {
          validPaths = [];
          minCost = current.cost;
        }
        if (current.cost == minCost) validPaths.push(current.path);
        continue;
      }

      let currentKey = current.position.join("|");

      if (seenPositions[currentKey] !== undefined && seenPositions[currentKey] < current.cost) {
        continue;
      }
      seenPositions[currentKey] = current.cost;

      if (current.cost > minCost) {
        continue;
      }

      let currentDirection = DIRECTIONS[current.position[2]];

      DIRECTIONS.forEach((direction, dirId) => {
        if (
          (direction[0] === -currentDirection[0] && direction[1] === -currentDirection[1]) ||
          (currentDirection[0] === -direction[0] && currentDirection[1] === -direction[1])
        ) {
          return;
        }

        let newPosition = [current.position[0] + direction[0], current.position[1] + direction[1], dirId];

        if (
          newPosition[1] < 0 ||
          newPosition[1] >= input.length ||
          newPosition[0] < 0 ||
          newPosition[0] >= input[0].length ||
          input[newPosition[1]][newPosition[0]] == "#"
        ) {
          return;
        }

        stack.push({
          path: [...current.path],
          position: newPosition,
          cost: current.cost + (newPosition[2] == current.position[2] ? 1 : 1001),
        });
      });
    }

    return [validPaths];
  };

  let [minPaths] = findAllMinPaths(startPosition, endPosition);

  let uniquePositions = {};
  minPaths.forEach((path) => path.forEach((position) => (uniquePositions[position] = uniquePositions[position]? uniquePositions[position] +1 : 1)));
  console.log(Object.keys(uniquePositions).length);
};

chemin(input);
