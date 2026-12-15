# Start a coding task with vibe-words

This repository requires Node 22.18 or later. Run `npm ci`, then run `npm run build -- --drafts` to preview the learning path. The generated skill folders are in `.cache/drafts/skills/`. To try them in Claude Code here, run `npm run try`. That command refreshes the seven vibe-words skills in this repo's local `.claude/skills/` and preserves other skill folders.

| Use | When |
| --- | --- |
| `/vibe-brief` | You are starting a feature and want the goal, steps, acceptance criteria, and out-of-scope list written down first. |
| `/vibe-fix-prompt` | You have a request, in any language, and want a precise English prompt for a coding agent. |
| `/vibe-bug-report` | Something is broken and the agent keeps guessing. |
| `/vibe-explain` | An AI answer is full of words you do not understand. |
| `/vibe-word` | You want the precise English term for a behavior or problem. |
| `/vibe-describe` | A screen looks off and you cannot say why. |
| `/vibe-coach` | You want one short wording tip after answers while you work. `/vibe-coach off` stops it. |

## Try one task

1. Pick a small change with an observable result. Example: a failed save must leave the draft open and let the user retry.
2. Use `/vibe-brief` to agree on the goal, the acceptance criteria, and what is out of scope. Ask for a plan first if the task crosses several parts of the app.
3. Use `/vibe-fix-prompt` on each request you send while you build.
4. Inspect the diff and run the smallest check that observes the behavior. If it fails and the agent starts guessing, use `/vibe-bug-report`.

Run `npm run build -- --drafts --reference` to look up terms outside the learning path. The reference preview uses `.cache/reference-drafts/`. Preview builds identify draft entries. A normal release build includes verified entries only.
