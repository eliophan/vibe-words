# Start a coding task with vibe-words

This repository requires Node 22.18 or later. Run `npm ci`, then run `npm run build -- --drafts` to preview the learning path. The generated skill folders are in `.cache/drafts/skills/`. To try them in Claude Code here, run `npm run try`. That command refreshes the four vibe-words skills in this repo's local `.claude/skills/` and preserves other skill folders.

| Use | When |
| --- | --- |
| `/setup` | You want a coding agent to read the repo's instructions and find the normal run and test commands. |
| `/word` | You want the precise English term for a behavior or problem. |
| `/fix-prompt` | You have a request and want a clearer prompt to give a coding agent. |
| `/coach` | You want to work through one task and get feedback on your prompt, diff, or checks. |

## Try one task

1. Pick a small change with an observable result. Example: a failed save must leave the draft open and let the user retry.
2. Use `/setup` to collect the relevant files, conventions, and checks. Ask the agent to read the project instructions.
3. Use `/fix-prompt` to define the acceptance criteria and what is out of scope. Ask for a plan first if the task crosses several parts of the app.
4. Inspect the diff and run the smallest check that observes the behavior. Paste the evidence into `/coach` to get the next step.

Run `npm run build -- --drafts --reference` to look up terms outside the learning path. The reference preview uses `.cache/reference-drafts/`. Preview builds identify draft entries. A normal release build includes verified entries only.
