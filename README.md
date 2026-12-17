# protos

Plan one product's screens by talking to an agent. Every screen state gets its own link and a short description that the product's developers and agents can follow.

## How do I see the screens?

Ask your agent to start the project, or run these commands from the project folder.

```sh
nvm use
pnpm dev
```

Open [the case viewer](http://127.0.0.1:4321/) and choose a case from the side menu. The description appears to the right of the screen. Choose a number to see the part it describes. Copy the address to point someone to that exact state. If a command fails, ask your agent to complete the first-time setup.

Typing and other interaction within a state works. Buttons that lead to another state do nothing, so choose that state from the menu.

## How do I work with an agent?

Tell your agent what to plan or draw. You do not need to know code or commands.

- “Start a feature for filtering places. It belongs to version 1.1.0.”
- “When nothing matches, suggest a nearby city instead.”
- “On iOS, ask for the location first.”
- “Show this screen on iPhone by default.”

The agent keeps each feature apart, checks the result and gives you the links to look at.

## How do I start a new product?

Keep each product in its own repository. Ask your agent to create one from this template and tell it the owner, name and visibility.

Agents start from [AGENTS.md](AGENTS.md).
