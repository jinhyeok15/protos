import type { Generate } from "../types.ts";

export const generate: Generate = ({ roles, skills }) => {
  return {
    "CLAUDE.md": "@AGENTS.md\n",
    ...Object.fromEntries(
      roles.map((r) => [".claude/agents/" + r.name + ".md", r.source]),
    ),
    ...Object.fromEntries(
      skills.map(([file, text]) => [
        ".claude/skills/" + file,
        text.replaceAll("](../../rules/", "](../../../.agents/rules/"),
      ]),
    ),
  };
};
