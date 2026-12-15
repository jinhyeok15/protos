import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { createHash } from "node:crypto";
import { generate as claude } from "../adapters/claude/adapter.ts";
import { generate as codex } from "../adapters/codex/adapter.ts";
import { generate as gemini } from "../adapters/gemini/adapter.ts";
import type { Role, Skill } from "../adapters/types.ts";
process.chdir(fileURLToPath(new URL("../../", import.meta.url)));
const read = (file: string) => fs.readFileSync(file, "utf8");
const check = process.argv.includes("--check");
const roles = fs
  .readdirSync(".agents/agents")
  .sort()
  .map((file): Role => {
    const source = read(".agents/agents/" + file);
    const [, header, body] = source.split(/^---$/m);
    const { name, description } = parse(header ?? "");
    if (file !== name + ".md" || !description || !body?.trim())
      throw Error(file);
    return { name, description, body: body.trim(), source };
  });
const skills = fs
  .readdirSync(".agents/skills", { recursive: true, encoding: "utf8" })
  .sort()
  .filter(
    (f) => f !== ".gitkeep" && fs.statSync(".agents/skills/" + f).isFile(),
  )
  .map((f): Skill => {
    const text = read(".agents/skills/" + f);
    if (f.endsWith("SKILL.md")) {
      const meta = parse(text.split(/^---$/m)[1] ?? "");
      if (!meta.description || f !== meta.name + "/SKILL.md") throw Error(f);
    }
    return [f, text];
  });
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
for (const [tool, generate] of Object.entries({ claude, codex, gemini })) {
  const files = generate({ roles, skills });
  const manifest = "." + tool + "/.sync-manifest.json";
  const previous: Record<string, string> = fs.existsSync(manifest)
    ? JSON.parse(read(manifest)) : {};
  const stale = Object.keys(previous).filter(
    (f) => !(f in files) && fs.existsSync(f),
  );
  if (stale.length)
    throw Error(
      "Review obsolete generated files before removing them: " +
        stale.join(", "),
    );
  files[manifest] =
    JSON.stringify(
      Object.fromEntries(Object.entries(files).map(([f, t]) => [f, hash(t)])),
      null,
      2,
    ) + "\n";
  for (const [file, text] of Object.entries(files)) {
    const current = fs.existsSync(file) ? read(file) : null;
    if (current === text) continue;
    if (
      check ||
      (current !== null &&
        file !== manifest &&
        previous[file] !== hash(current))
    )
      throw Error("Review drift in " + file + " and run pnpm agents:sync");
    fs.mkdirSync(file.slice(0, file.lastIndexOf("/") + 1) || ".", {
      recursive: true,
    });
    fs.writeFileSync(file, text);
  }
  console.log(
    tool +
      " · " +
      roles.length +
      " roles · " +
      skills.filter(([f]) => f.endsWith("SKILL.md")).length +
      " skills",
  );
}
