import type { Generate } from "../types.ts";

export const generate: Generate = ({ roles }) => {
  return Object.fromEntries(
    roles.map(({ name, description, body }) => [
      ".codex/agents/" + name + ".toml",
      [
        "name = " + JSON.stringify(name),
        "description = " + JSON.stringify(description),
        "developer_instructions = " + JSON.stringify(body),
        "",
      ].join("\n"),
    ]),
  );
};
