// Writes the issues that hand a release over to the product. It sends nothing.
// With a repository, it leaves out the issues that already exist there.
// Usage: pnpm changes 1.1.0 [folder] [owner/name]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { screenOf } from "../src/lib/routes.ts";
import type { Flow, Release, Spec } from "../src/lib/types.ts";
import { git } from "./codes.ts";
import { handover } from "./handover.ts";
import type { Snapshot } from "./handover.ts";

const [version = "", folder, product] = process.argv.slice(2);
const released = git("tag", "--list", "v*")
  .split("\n")
  .filter((tag) => /^v\d+\.\d+\.\d+$/.test(tag))
  .map((tag) => tag.slice(1))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
if (!released.includes(version))
  throw Error(
    `${version || "The version"} is not released. Released: ${released.join(", ") || "none"}`,
  );
const previous = released[released.indexOf(version) - 1] ?? "";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "changes-"));
process.on("exit", () => fs.rmSync(root, { recursive: true, force: true }));
const load = async (file: string) =>
  fs.existsSync(file) ? (await import(pathToFileURL(file).href)).default : {};

async function read(release: string): Promise<Snapshot> {
  const snapshot: Snapshot = {
    files: {},
    specs: {},
    flows: {},
    platforms: {},
    viewports: {},
  };
  if (!release) return snapshot;
  const at = path.join(root, release);
  fs.mkdirSync(at);
  const archive = execFileSync("git", ["archive", "v" + release], {
    maxBuffer: 2 ** 30,
  });
  execFileSync("tar", ["-x", "-C", at], { input: archive });
  for (const file of fs.globSync("src/**/*", { cwd: at }).sort()) {
    const full = path.join(at, file);
    if (!fs.statSync(full).isFile()) continue;
    // Latin-1 keeps every byte, so that images compare correctly too.
    snapshot.files[file] = fs.readFileSync(full, "latin1");
    if (/^src\/pages\/.+\/_spec\.ts$/.test(file))
      snapshot.specs[screenOf("/" + file)] = (await load(full)) as Spec;
    if (/^src\/flows\/.+\.ts$/.test(file))
      snapshot.flows[file] = (await load(full)) as Flow;
  }
  snapshot.platforms = await load(path.join(at, "src/platforms.ts"));
  // The device a screen opens with matters only to the viewer.
  const { defaultDevice: _, ...viewports } = await load(
    path.join(at, "src/design/foundations/viewports.ts"),
  );
  snapshot.viewports = viewports;
  return snapshot;
}

// Each task came in with one merge commit that holds its feature.ts.
const tasks = new Map<string, Release["feature"]>();
const merges = git(
  "log",
  "--first-parent",
  "--merges",
  "--reverse",
  "--format=%H",
  (previous && `v${previous}..`) + "v" + version,
);
for (const commit of merges.split("\n").filter(Boolean)) {
  const file = path.join(root, commit + ".ts");
  fs.writeFileSync(file, git("show", commit + ":feature.ts"));
  const release = (await load(file)) as Release | undefined;
  if (release?.version === version)
    tasks.set(release.feature.code, release.feature);
}

const remote = git("remote", "get-url", "origin");
const repository = /github\.com[:/](.+?)(?:\.git)?$/.exec(remote)?.[1];
const issues = handover({
  version,
  previous,
  source: repository ? "https://github.com/" + repository : "",
  tasks: [...tasks.values()],
  before: await read(previous),
  after: await read(version),
});
if (!issues.length) console.log("Nothing changed for the product.");
// Titles are compared here, because a retry must never create an issue twice.
const existing = new Map<string, string>();
if (product) {
  const list = execFileSync(
    "gh",
    `issue list -R ${product} --state all --limit 10000 --json title,url`.split(
      " ",
    ),
    { encoding: "utf8", maxBuffer: 2 ** 28 },
  );
  for (const { title, url } of JSON.parse(list)) existing.set(title, url);
}
for (const [index, { title, body }] of issues.entries()) {
  if (!folder) {
    console.log(`# ${title}\n\n${body}`);
    continue;
  }
  if (existing.has(title)) {
    console.log(`Exists: ${existing.get(title)}\t${title}`);
    continue;
  }
  fs.mkdirSync(folder, { recursive: true });
  const file = path.join(folder, `${String(index + 1).padStart(2, "0")}.md`);
  fs.writeFileSync(file, body);
  console.log(`${file}\t${title}`);
}
