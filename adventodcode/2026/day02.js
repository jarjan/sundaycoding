import fs from "fs/promises";
import path from "path";
import url from "url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const inputFile = path.join(__dirname, "./input/day02.txt");

fs.readFile(inputFile, { encoding: "utf8" })
  .then((str) => {
    console.log("part1: ", part1(str));
    console.log("part2: ", part2(str));
  })
  .catch((err) => {
    console.error(err);
  });

const test = "roygbvroygbvroygbv"; // programm
const waypoint = "roygbv"; // roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

function part1(str) {
  let sum = 0;
  let currIndex = 0;

  for (let i = 0; i < str.length; i++) {
    const newIndex = waypoint.indexOf(str[i]);
    if (currIndex < newIndex) {
      sum += newIndex - currIndex;
    } else if (currIndex > newIndex) {
      sum += newIndex + waypoint.length - currIndex;
    } else {
      sum += waypoint.length;
    }
    // console.log({ letter: str[i], newIndex, currIndex, sum });
    currIndex = newIndex;
  }

  return sum;
}
// obbvb  - 16, 1 3 6 1 5
// roygbv – 11
// vbgyor – 30
// vvvvvv – 35

console.log("roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv");
console.log("test1: ", part1(test));

// roygbv
function part2(str) {
  const order = "rvbgyo";
  const sortedStr = str
    .split("")
    .toSorted((a, b) => order.indexOf(a) - order.indexOf(b))
    .join("");

  // console.log({ str, sortedStr });

  return part1(sortedStr);
}

// rybryb -> rrbbyy                   – 32
// vrvbvg -> rvvvbg                   – 33
// groovyyoyo ->                      – 55
// roygbvroygbvroygbv ->              – 103

console.log("test2: ", part2(test));
