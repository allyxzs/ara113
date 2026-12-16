import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

function rodar(...args: string[]): string {
  return execFileSync("node", ["src/main.ts", ...args], { encoding: "utf-8" });
}

test("CLI --version", () => assert.match(rodar("--version"), /ara113 1\.0\.0/));
test("CLI demo", () => assert.match(rodar("demo"), /Placar: 5\/6/));
test("CLI rodar no exemplo sai verde", () => {
  assert.match(rodar("rodar", "exemplo/suite-exemplo.json"), /4\/4 verdes/);
});
