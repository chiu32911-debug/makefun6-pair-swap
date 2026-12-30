// Swap every adjacent pair of characters on each line of the input.
// A character is a Unicode code point: spreading a line into an array
// keeps characters past U+FFFF, most emoji among them, whole.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input").find((name) => name.endsWith(".in"));
const text = readFileSync("/input/" + inputName, "utf8");

// Every line ends with a line feed, the last one too, so splitting
// leaves one empty piece after the final feed; that piece is not a line.
const lines = text.split("\n");
lines.pop();

function swapPairs(line) {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const held = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = held;
  }
  return characters.join("");
}

const answer = lines.map(swapPairs).join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + inputName.replace(/\.in$/, ".out"), answer, "utf8");
