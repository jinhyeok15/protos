import assert from "node:assert/strict";
import { test } from "node:test";
import { compareVersions, nextScreen, nextTask } from "../scripts/codes.ts";

const places = [
  { screen: "place/detail", code: "PLC-002" },
  { screen: "place/search", code: "PLC-001" },
];

test("a final version comes after its development versions", () => {
  const order = ["0.2.2", "1.0.0-dev.2", "1.0.0-dev.10", "1.0.0", "1.0.1-dev.1", "1.0.1", "1.10.0"];
  assert.deepEqual([...order].reverse().sort(compareVersions), order);
  assert.equal(compareVersions("v1.0.0", "1.0.0"), 0);
});

test("task codes count up and ignore codes of other systems", () => {
  assert.equal(nextTask([]), "TASK-001");
  assert.equal(nextTask(["TASK-009", "TASK-002", "ABC-40"]), "TASK-010");
});

test("a screen continues the pattern of its area", () => {
  assert.equal(nextScreen("place/review", places), "PLC-003");
  assert.equal(
    nextScreen("login/form", [{ screen: "login/reset", code: "ADF1234" }]),
    "ADF1235",
  );
});

test("a new area gets letters that no other area uses", () => {
  assert.equal(nextScreen("library/loans", places), "LBR-001");
  assert.notEqual(nextScreen("palace/map", places).slice(0, 4), "PLC-");
  assert.equal(nextScreen("my", places), "MY-001");
});
