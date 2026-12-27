import { readdirSync, readFileSync, writeFileSync } from "fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text ? text.replace(/\n$/, "").split("\n") : [];
const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");
writeFileSync(outputDir + "/" + name.replace(/in$/, "out"), answer);
