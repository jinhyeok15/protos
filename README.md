# protos

Plan one product's screens by talking to an agent. Every approved screen state gets its own link and a short specification that client developers can follow.

## How do I see the screens?

Ask your agent to start the project, or run these commands from the project folder.

```sh
nvm use
pnpm dev
```

Open [the case viewer](http://127.0.0.1:4321/) and choose a case from the side menu. The specification appears above the screen. Copy the address to point someone to that exact state. If a command fails, ask your agent to complete the first-time setup.

Typing and other interaction within a state works. Buttons that lead to another state do nothing, so choose that state from the menu.

## How do I work with an agent?

1. **Request** — “Propose a library search page with one match and an empty result. Wait for my approval.”
2. **Decide** — Review the proposed flow and answer the open questions. For example, “Approved. Allow searches from two characters.”
3. **Review** — The agent implements the approved scope, checks it and gives you the links. Ask for changes in the same way.
4. **Release** — “Release this version” prepares a tagged specification version. “What changed since v1.0.0?” lists what a client needs to adopt.

The agent records your decisions in each screen's `page.md`, so another agent can continue from there.

## How do I start a new product?

Keep each product in its own repository. Ask your agent to create one from this template and tell it the owner, name and visibility.

Agents start from [AGENTS.md](AGENTS.md).
