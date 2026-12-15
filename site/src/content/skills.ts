// Human-facing copy for each skill page. Every claim here must match what the skill's SKILL.md tells the agent to do.
export type SkillCopy = {
  name: string
  title: string
  tagline: string
  covers: string[]
  whenToUse: string
  examples: string[]
  pairsWith: { name: string; why: string }[]
}

export const SKILLS: SkillCopy[] = [
  {
    name: "setup",
    title: "Setup",
    tagline: "Get your project ready before the AI edits anything.",
    covers: [
      "Reads the project instructions and README, then finds the run, test, lint, and type-check commands",
      "Points to the smallest place to start and a check that proves the change works",
      "Writes a first prompt you can copy, with the goal, scope, and how to check the result",
      "Leaves product decisions you have not made as open questions instead of guessing",
      "Only inspects by default: no installs, commands, or file changes unless you say so",
    ],
    whenToUse: "At the start of a task in a project you or the AI do not know well yet, before asking for any code.",
    examples: [
      "When saving the profile fails, the form closes and the user loses their draft. Give me a first prompt.",
      "I want to add a dark mode toggle to this app. Where should my coding agent start?",
      "Prepare this repo so my agent can fix the failing checkout test.",
    ],
    pairsWith: [
      { name: "coach", why: "Practice the next step" },
      { name: "fix-prompt", why: "Sharpen the first prompt" },
    ],
  },
  {
    name: "coach",
    title: "Coach",
    tagline: "One next step at a time, on a real task.",
    covers: [
      "Finds the earliest step that would change the outcome: define, give context, plan, inspect the diff, run a check, iterate",
      "Teaches up to two words that make that step more precise",
      "Gives you one move to try and asks for the one thing it needs next, such as a diff or test output",
      "Treats checks it did not see as unconfirmed",
      "Stays read-only and asks before any change to your files",
    ],
    whenToUse: "When you are in the middle of a task and are not sure what to do next, or want feedback on a prompt, diff, or test result.",
    examples: [
      "My agent changed the search feature. I have a diff but have not run anything. What next?",
      "Here is my prompt. Why does the AI keep changing files I did not ask about?",
      "The test still fails after the fix. Help me figure out where to look.",
    ],
    pairsWith: [
      { name: "setup", why: "Start a task" },
      { name: "word", why: "Look up a word it teaches" },
    ],
  },
  {
    name: "fix-prompt",
    title: "Fix prompt",
    tagline: "Turn a vague request into a precise one.",
    covers: [
      "Rewrites your request in clear English, from any language",
      "Swaps vague phrases for the precise words from the dictionary",
      "Adds a result you can check and keeps the scope to what you asked",
      "Explains each new word in your language, so you learn it",
      "Lists extra ideas separately instead of slipping them into the prompt",
    ],
    whenToUse: "Before you send a request that feels vague, or when the AI keeps building the wrong thing.",
    examples: [
      "make sure payments don't get charged twice when the network fails",
      "the search box sends way too many requests when I type, fix it",
      "make the page not jump around when images load",
    ],
    pairsWith: [
      { name: "word", why: "Look up one word" },
      { name: "setup", why: "Start from the project" },
    ],
  },
  {
    name: "word",
    title: "Word",
    tagline: "Describe the thing. Get the precise word.",
    covers: [
      "Finds the English term for something you can only describe, in any language",
      "Explains it plainly in your language, with why it exists and where the name comes from",
      "Gives a prompt you can copy and the mistake AI makes without the word",
      "Tells close words apart and names the next word to learn on your track",
      "Says “not in vibe-words yet” instead of inventing a source",
    ],
    whenToUse: "When you can describe an effect or a problem but do not know what it is called, and want the exact word to prompt with.",
    examples: [
      "the thing where retrying a payment doesn't charge the card twice",
      "when two requests buy the last ticket at the same time",
      "the space between two letters like A and V",
    ],
    pairsWith: [
      { name: "fix-prompt", why: "Use the word in a prompt" },
      { name: "coach", why: "Practice with it" },
    ],
  },
]
