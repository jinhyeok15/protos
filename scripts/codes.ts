// Gives the next task and screen codes, counting the tasks that are still in progress.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

export const git = (...args: string[]) => {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
};

const parts = (version: string) => version.replace(/^v/, "").split(/-dev\.|\./).map(Number);
/** Orders versions by the version rules: 1.0.0-dev.2, 1.0.0-dev.10, 1.0.0, 1.0.1-dev.1. */
export function compareVersions(a: string, b: string) {
  const [left, right] = [parts(a), parts(b)];
  for (let i = 0; i < 4; i++) {
    // A final version comes after its development versions.
    const difference = (left[i] ?? Infinity) - (right[i] ?? Infinity);
    if (difference) return difference;
  }
  return 0;
}

const numbered = /^(.*?)(\d+)$/;
const next = (prefix: string, codes: string[], digits = 3) => {
  const used = codes
    .filter((code) => code.startsWith(prefix))
    .map((code) => Number(code.slice(prefix.length)) || 0);
  return prefix + String(Math.max(0, ...used) + 1).padStart(digits, "0");
};

export const nextTask = (codes: string[]) => next("TASK-", codes);

/** Continues the pattern of the same area, or starts one from three letters. */
export function nextScreen(
  screen: string,
  existing: { screen: string; code: string }[],
) {
  const area = screen.split("/")[0]!;
  const codes = existing.map((item) => item.code);
  const same = existing
    .filter((item) => item.screen.split("/")[0] === area)
    .map((item) => numbered.exec(item.code))
    .filter((match) => match !== null)
    .at(-1);
  if (same) return next(same[1]!, codes, same[2]!.length);
  const [first = "X", ...rest] = area.toUpperCase().replace(/[^A-Z]/g, "");
  const order = [
    ...rest.filter((letter) => !"AEIOU".includes(letter)),
    ...rest.filter((letter) => "AEIOU".includes(letter)),
  ];
  for (let i = 0; i < Math.max(1, order.length - 1); i++) {
    const prefix = first + order.slice(i, i + 2).join("") + "-";
    if (!codes.some((code) => code.startsWith(prefix)))
      return next(prefix, codes);
  }
  return next(area.toUpperCase() + "-", codes);
}

/** The branches of tasks that are not part of main yet, newest first. */
export function taskBranches() {
  const main = git("rev-parse", "--verify", "-q", "origin/main")
    ? "origin/main"
    : "main";
  const refs = git(
    "for-each-ref",
    "--sort=-committerdate",
    "--format=%(refname:short)",
    `--no-merged=${main}`,
    "refs/heads/feature",
    "refs/remotes/origin/feature",
  ).split("\n");
  const seen = new Set<string>();
  return refs.filter((ref) => {
    const name = ref.replace(/^origin\//, "");
    return ref && !seen.has(name) && seen.add(name);
  });
}

/** Every screen code here and in the tasks in progress. */
export function screenCodes() {
  const line = /src\/pages\/(.+)\/_spec\.ts:\s+code: "([^"]+)"/;
  const found = taskBranches().flatMap((ref) =>
    git("grep", "-E", '^  code: "', ref, "--", "src/pages").split("\n"),
  );
  for (const file of fs.globSync("src/pages/**/_spec.ts"))
    found.push(
      `${file}:${/^ {2}code: "[^"]+"/m.exec(fs.readFileSync(file, "utf8"))?.[0]}`,
    );
  return found.flatMap((text) => {
    const match = line.exec(text);
    return match ? [{ screen: match[1]!, code: match[2]! }] : [];
  });
}
