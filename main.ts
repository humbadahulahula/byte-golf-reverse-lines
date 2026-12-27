// Reverse every line, code point by code point.
import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0]; // the single input file
const text = readFileSync(input + "/" + name, "utf8");
const body = text.endsWith("\n") ? text.slice(0, -1) : text;
const lines = text === "" ? [] : body.split("\n");
writeFileSync(output + "/" + name.replace(/in$/, "out"), lines.map((line) => [...line].reverse().join("") + "\n").join(""));
