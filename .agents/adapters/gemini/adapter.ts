import type { Generate } from "../types.ts";

export const generate: Generate = ({ roles }) => {
  return {
    ".gemini/settings.json":
      JSON.stringify(
        { context: { fileName: ["AGENTS.md", "GEMINI.md"] } },
        null,
        2,
      ) + "\n",
    ...Object.fromEntries(
      roles.map((r) => [".gemini/agents/" + r.name + ".md", r.source]),
    ),
  };
};
