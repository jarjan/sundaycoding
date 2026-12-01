import fs from "fs/promises";
import path from "path";
import url from "url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const inputFile = path.join(__dirname, "./input/day01.txt");

fs.readFile(inputFile, { encoding: "utf8" })
  .then((str) => {
    const arr = str.split("\n");

    console.log("part1: ", part1(arr));
    console.log("part2: ", part2(arr));
  })
  .catch((err) => {
    console.error(err);
  });

const test = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

function part1(arr) {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (map.has(num)) {
      map.set(num, map.get(num) + 1);
    } else {
      map.set(num, 1);
    }
  }

  const sortedArr = Array.from(map.entries()).toSorted(
    ([prevNum, prevCount], [nextNum, nextCount]) => nextCount - prevCount,
  );

  const result =
    BigInt(sortedArr[0][0]) * BigInt(sortedArr[1][0]) * BigInt(sortedArr[2][0]);

  return result.toString();
}

console.log("test1: ", part1(test));

function part2(arr) {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (map.has(num)) {
      map.set(num, map.get(num) + 1);
    } else {
      map.set(num, 1);
    }
  }

  const sortedArr = Array.from(map.entries()).toSorted(
    ([prevNum, prevCount], [nextNum, nextCount]) => prevCount - nextCount,
  );

  const result =
    BigInt(sortedArr[0][0]) * BigInt(sortedArr[1][0]) * BigInt(sortedArr[2][0]);

  return result.toString();
}

console.log("test2: ", part2(test));
