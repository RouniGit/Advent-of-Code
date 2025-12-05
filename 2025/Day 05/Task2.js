const fs = require("fs");

const input = fs
  .readFileSync("input.txt", "utf8")
  .trim()
  .split("\n\n")
  .map((x) => x.trim());

const lengthLignes = input.length;
const lengthColonnes = input[0].length;

const isInBoundary = (i, j) => {
  return i >= 0 && i < lengthLignes && j >= 0 && j < lengthColonnes;
};

reponse = 0;


[ranges, Ids] = input.map(line => line.split("\n"));


ranges = ranges.map(range => range.split("-").map(Number));

// const checkRangeOnFreshIds = (ranges, freshIds) => {
//   for (let i = 1; i < ranges.length; i++) {

//     rangeInf = ranges[i][0];
//     rangeSup = ranges[i][1];

//     isBeetween = false;

//     for (let j = 0; j < freshIds.length; j++) {
//       freshIdInf = freshIds[j][0];
//       freshIdSup = freshIds[j][1];

//       // range out of known freshIds
//       if (rangeInf > freshIdSup || rangeSup < freshIdInf) {
//         continue;
//       }

//       isBeetween = true;

//       // range fully contains freshId
//       if (rangeInf < freshIdInf && rangeSup > freshIdSup) {
//         freshIds[j][0] = rangeInf;
//         freshIds[j][1] = rangeSup;
//         continue;
//       }

//       // range fully contained in freshId
//       if (rangeInf > freshIdInf && rangeSup < freshIdSup) {
//         continue;
//       }

//       // range overlaps on the left side
//       if (rangeInf < freshIdInf && rangeSup > freshIdInf) {
//         freshIds[j][0] = rangeInf;
//       }

//       // range overlaps on the right side
//       if (rangeInf > freshIdInf && rangeInf < freshIdSup) {
//         if (rangeSup <= freshIdSup) {
//           continue;
//         }
//         else {
//           freshIds[j][1] = rangeSup;
//           break;
//         }
//       }

//     }

//     if (!isBeetween) {
//       freshIds = [...freshIds, [rangeInf, rangeSup]];
//     }

//   }
//   return freshIds;
// }

const mergeIntervals = (intervals) => {

  if (intervals.length <= 1) {
    return intervals;
  }

  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const current = intervals[i];

    lastEnd = last[1];
    currentStart = current[0];
    currentEnd = current[1];

    if (currentStart <= lastEnd) {
      lastEnd = Math.max(lastEnd, currentEnd);
    } else {
      merged.push(current);
    }
  }
  return merged;
}

const freshIds = mergeIntervals(ranges);


for (const [start, end] of freshIds) {
  reponse += end - start + 1;
}

console.log("Response :", reponse);
