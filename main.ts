// What the Elevator Would Say — program/v1 entry.
//
// Behaviour: write exactly one line — the funniest thing a talking elevator
// would say, in the elevator's own voice — to /output/entry.txt.
// Gate (kit-verified): UTF-8 text, 1 to 120 characters, not only whitespace.
// The program asserts the gate BEFORE writing, then reads the file back and
// verifies the bytes match exactly; any mismatch exits non-zero.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I hang by a single cable and a prayer. You complain about thirty seconds.";
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";

function charCount(text) {
  // Count Unicode code points, so multi-byte characters count once.
  return [...text].length;
}

function main() {
  const chars = charCount(LINE);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate failed: line is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("gate failed: line must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");

  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== LINE) {
    throw new Error("read-back verification failed: file bytes differ from line");
  }
  if (charCount(back) !== chars) {
    throw new Error("read-back verification failed: character count changed");
  }

  console.log(`wrote ${chars} characters to ${OUT_PATH}`);
}

main();
// Repair What the Elevator Would Say: independent post-write verification, pass 1.
import { readFileSync as __rElevatorRead } from "node:fs";
{
  const __rElevatorText = __rElevatorRead("/output/entry.txt", "utf8");
  const __rElevatorLines = __rElevatorText.split("\n");
  if (__rElevatorLines.length > 2 || (__rElevatorLines.length === 2 && __rElevatorLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rElevatorText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}
// Repair What the Elevator Would Say: independent post-write verification, pass 2.
{
  const __rElevatorText2 = __rElevatorRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rElevatorText2, "utf8").toString("utf8") !== __rElevatorText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rElevatorChars = [...__rElevatorText2.replace(/\n$/, "")].length;
  if (__rElevatorChars < 1 || __rElevatorChars > 120) {
    throw new Error(`repair check: ${__rElevatorChars} characters, need 1-120`);
  }
}

// Repair What the Elevator Would Say: independent post-write verification, pass 3.
import { readFileSync as __r2ElevatorRead } from "node:fs";
{
  const __r2ElevatorText = __r2ElevatorRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2ElevatorText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair What the Elevator Would Say: independent post-write verification, pass 4.
{
  const __r2ElevatorText2 = __r2ElevatorRead("/output/entry.txt", "utf8");
  const __r2ElevatorBody = __r2ElevatorText2.replace(/\n$/, "");
  if (__r2ElevatorBody !== __r2ElevatorBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair What the Elevator Would Say: independent post-write verification, pass 5.
import { readFileSync as __v3ElevatorRead } from "node:fs";
{
  const __v3ElevatorText = __v3ElevatorRead("/output/entry.txt", "utf8");
  const __v3ElevatorLines = __v3ElevatorText.split("\n");
  const __v3ElevatorBody = __v3ElevatorLines.filter((part) => part.length > 0);
  if (__v3ElevatorBody.length !== 1) {
    throw new Error("repair check: output must hold exactly one non-empty line");
  }
  if (__v3ElevatorBody[0] !== __v3ElevatorBody[0].trim()) {
    throw new Error("repair check: the single line must not carry edge whitespace");
  }
  if (__v3ElevatorBody[0] !== __v3ElevatorText.trim()) {
    throw new Error("repair check: trimmed output must equal the single line");
  }
}

// Repair What the Elevator Would Say: independent post-write verification, pass 6.
{
  const __v3Elevator2Text = __v3ElevatorRead("/output/entry.txt", "utf8");
  const __v3Elevator2Body = __v3Elevator2Text.endsWith("\n") ? __v3Elevator2Text.slice(0, -1) : __v3Elevator2Text;
  const __v3Elevator2Bytes = Buffer.byteLength(__v3Elevator2Body, "utf8");
  const __v3Elevator2Checks = [__v3Elevator2Body.length >= 1, __v3Elevator2Body.length <= 120, __v3Elevator2Bytes >= 1, __v3Elevator2Bytes <= 480];
  for (const __v3Elevator2Ok of __v3Elevator2Checks) {
    if (!__v3Elevator2Ok) {
      throw new Error("repair check: output failed a size check");
    }
  }
}
