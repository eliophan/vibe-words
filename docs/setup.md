# Start a coding task with vibe-words

Install the skills with `npx skills@latest add eliophan/vibe-words`. To try changes from this repository in Claude Code, run `npm ci`, then `npm run try`. That command refreshes the eight vibe-words skills in this repo's local `.claude/skills/`, removes skills it installed earlier that no longer exist, and keeps other skill folders.

| Use | When |
| --- | --- |
| `/vibe-brief` | You are starting a feature and want the goal, steps, acceptance criteria, and out-of-scope list written down first. |
| `/vibe-fix-prompt` | You have a request, in any language, and want a precise English prompt for a coding agent. |
| `/vibe-bug-report` | Something is broken and the agent keeps guessing. |
| `/vibe-explain` | An AI answer is full of words you do not understand. |
| `/vibe-word` | You want the precise English term for a behavior or problem. |
| `/vibe-describe` | A screen looks off and you cannot say why. |
| `/vibe-coach` | You want one short wording tip after answers while you work. `/vibe-coach off` stops it. |
| `/vibe-learn` | You want to study: a short lesson on a word or topic, a quiz on words you learned, or a roadmap toward a field or a job. |

## Try one task

1. Pick a small change with an observable result. Example: a failed save must leave the draft open and let the user retry.
2. Use `/vibe-brief` to agree on the goal, the acceptance criteria, and what is out of scope. Ask for a plan first if the task crosses several parts of the app.
3. Use `/vibe-fix-prompt` on each request you send while you build.
4. Inspect the diff and run the smallest check that observes the behavior. If it fails and the agent starts guessing, use `/vibe-bug-report`.

