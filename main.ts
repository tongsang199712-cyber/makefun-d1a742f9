import fs from "node:fs";

const files = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + files[0], "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) {
  lines.pop();
}
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
fs.writeFileSync("/output/" + files[0].replace(/\.in$/, ".out"),
  text === "" ? "" : answer + "\n");
