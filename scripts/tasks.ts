// Lists the tasks in progress by version, the open one, and the next free task code.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Release } from "../src/lib/types.ts";
import { compareVersions, git, nextTask, taskBranches } from "./codes.ts";

const folder = fs.mkdtempSync(path.join(os.tmpdir(), "tasks-"));
const open = git("branch", "--show-current");
const tasks = [];
for (const [index, ref] of taskBranches().entries()) {
  const name = ref.replace(/^origin\//, "");
  // The open task shows what is in the folder now, saved or not.
  const text =
    name === open
      ? fs.readFileSync("feature.ts", "utf8")
      : git("show", `${ref}:feature.ts`);
  const file = path.join(folder, `${index}.ts`);
  fs.writeFileSync(file, text);
  const { default: release }: { default: Release } = await import(
    pathToFileURL(file).href
  );
  tasks.push({
    version: release.version,
    ...release.feature,
    branch: name,
    changed: git("log", "-1", "--format=%cs %s", ref),
  });
}
fs.rmSync(folder, { recursive: true });
tasks.sort((a, b) => compareVersions(a.version, b.version));
for (const task of tasks) {
  console.log(
    `${task.branch === open ? "*" : " "} ${task.version}  ${task.code}  ${task.title}`,
  );
  console.log(`      ${task.branch}, last change: ${task.changed}`);
  for (const question of task.questions ?? [])
    console.log(`      undecided, needed before ${question.before}: ${question.text}`);
}
if (!tasks.length) console.log("No task in progress.");
console.log(`\nOpen: ${open || "none"}`);
const unsaved = git("status", "--porcelain").split("\n").filter(Boolean).length;
if (unsaved) console.log(`Not saved: ${unsaved} files`);
const ahead = git("rev-list", "--count", "@{upstream}..HEAD");
if (Number(ahead)) console.log(`Not saved online: ${ahead} changes`);
if (!git("remote")) console.log("No online storage is connected.");
const released = git("tag", "--list", "v*").split("\n").sort((a, b) => compareVersions(b, a));
console.log(`Released: ${released.join(", ") || "nothing yet"}`);
// Codes stay taken after a release, so look at merged tasks too.
const used = (git("log", "--all", "--format=%s") + "\n" + git("branch", "-a"))
  .match(/TASK-\d+/g);
console.log(`Next code: ${nextTask(used ?? [])}`);
