// Human-facing copy for each skill page. Every claim here must match what the skill's SKILL.md tells the agent to do.
export type SkillCopy = {
  name: string
  title: string
  tagline: string
  // Meta description for search results: the tagline, then what the skill does, in about 150 characters.
  description: string
  covers: string[]
  whenToUse: string
  examples: string[]
  pairsWith: { name: string; why: string }[]
}

export const SKILLS: SkillCopy[] = [
  {
    name: "vibe-fix-prompt",
    title: "Fix prompt",
    tagline: "Check a prompt before you send it, and get a precise one back.",
    description: "Check a prompt before you send it. /vibe-fix-prompt finds what is vague or missing, swaps in precise words, and translates prompts from any language.",
    covers: [
      "Finds what is vague or missing: the goal, the scope, and how to check the result",
      "Swaps vague phrases for the precise words from the dictionary",
      "Translates prompts from Vietnamese or any language, and says why each English term was chosen",
      "Keeps to what you asked: no invented numbers or extra requirements, open values stay as questions",
      "Explains each new word in your language, so you learn it",
    ],
    whenToUse: "Before you send a request that feels vague, when you wrote it in your own language, or when the AI keeps building the wrong thing.",
    examples: [
      "make sure payments don't get charged twice when the network fails",
      "the search box sends way too many requests when I type, fix it",
      "make the page not jump around when images load",
    ],
    pairsWith: [
      { name: "vibe-word", why: "Look up one word" },
      { name: "vibe-brief", why: "Plan a whole feature" },
    ],
  },
  {
    name: "vibe-word",
    title: "Word",
    tagline: "Describe the thing. Get the precise word.",
    description: "Describe the thing, get the precise English word. /vibe-word explains it in your language, with why it exists and where the name comes from.",
    covers: [
      "Finds the English term for something you can only describe, in any language",
      "Explains it plainly in your language, with why it exists and where the name comes from",
      "Shows the vague way people say it next to a prompt that uses the word",
      "Tells close words apart and names the next word to learn on your track",
      "Says “not in vibe-words yet” instead of inventing a source",
    ],
    whenToUse: "When you meet a word you do not know, or can describe an effect but do not know what it is called.",
    examples: [
      "the thing where retrying a payment doesn't charge the card twice",
      "a small message that pops up in the corner and then disappears",
      "the space between two letters like A and V",
    ],
    pairsWith: [
      { name: "vibe-fix-prompt", why: "Use the word in a prompt" },
      { name: "vibe-explain", why: "Understand a whole answer" },
    ],
  },
  {
    name: "vibe-explain",
    title: "Explain",
    tagline: "Understand what the AI just told you.",
    description: "Understand what the AI just told you. /vibe-explain retells an answer in plain words in your language and lists the technical words worth learning.",
    covers: [
      "Re-tells the last AI answer, or text you paste, in plain words in your language",
      "Keeps every fact and adds no new claims",
      "Says what you are expected to do next, if anything",
      "Lists the technical words in the answer worth learning, with one line each",
    ],
    whenToUse: "When an AI answer is full of words you do not know and you are not sure what happened or what to do.",
    examples: [
      "(after an answer) explain that in plain words",
      "The flaky test was caused by a race condition between the cache warm-up and the first request.",
    ],
    pairsWith: [
      { name: "vibe-word", why: "Go deeper on one word" },
      { name: "vibe-bug-report", why: "If it is about a bug" },
    ],
  },
  {
    name: "vibe-describe",
    title: "Describe",
    tagline: "Turn “it looks off” into words a designer would use.",
    description: "Turn “it looks off” into words a designer would use. /vibe-describe names the likely causes, like hierarchy or spacing, and writes a prompt to change them.",
    covers: [
      "Names the likely causes of a feeling, such as hierarchy, spacing, contrast, or type",
      "Points to where each one shows on the screen, and says when it is only a guess",
      "Writes a prompt that changes only the named properties and asks for before and after screenshots",
      "Leaves exact values to you or your design system instead of inventing them",
    ],
    whenToUse: "When a screen feels cluttered, cheap, boring, or off, and you cannot say why.",
    examples: [
      "the pricing page looks cluttered and kind of cheap",
      "the dashboard feels heavy, I don't know why",
      "this form looks unprofessional",
    ],
    pairsWith: [
      { name: "vibe-fix-prompt", why: "Polish the prompt" },
      { name: "vibe-word", why: "Look up a design word" },
    ],
  },
  {
    name: "vibe-brief",
    title: "Brief",
    tagline: "Decide what to build before the AI builds it.",
    description: "Decide what to build before the AI builds it. /vibe-brief asks a few questions, then writes a brief with the goal, steps, and acceptance criteria.",
    covers: [
      "Asks up to four questions first, each with a likely default you can accept",
      "Writes a brief with the goal, small steps, acceptance criteria, and what is out of scope",
      "Keeps guesses under Assumptions, not inside the steps",
      "Tells the agent to read the code, propose a plan, and wait for your approval",
    ],
    whenToUse: "When you start a new feature, or the AI keeps going in a direction you did not want.",
    examples: [
      "I want users to be able to save a draft of their post",
      "add a dark mode toggle to the settings page",
      "let people invite a teammate by email",
    ],
    pairsWith: [
      { name: "vibe-fix-prompt", why: "Sharpen a single request" },
      { name: "vibe-bug-report", why: "When something breaks" },
    ],
  },
  {
    name: "vibe-bug-report",
    title: "Bug report",
    tagline: "Stop the guessing loop with one clear report.",
    description: "Stop the guessing loop. /vibe-bug-report collects what happened, what you expected, the steps, and the logs into a report an AI can fix from.",
    covers: [
      "Asks only for what is missing: what happened, what you expected, steps, and the logs",
      "Lists the fixes the AI already tried, so it does not repeat them",
      "Copies your error messages exactly and never invents a cause",
      "Tells the agent to reproduce the bug and find the root cause before changing code",
    ],
    whenToUse: "When the app is broken and the AI keeps trying random fixes that do not work.",
    examples: [
      "the login button does nothing, the AI changed it 4 times already",
      "the page is blank after I deploy, but it works on my machine",
      "sometimes the cart shows the wrong total",
    ],
    pairsWith: [
      { name: "vibe-explain", why: "Understand the fix" },
      { name: "vibe-word", why: "Name what you see" },
    ],
  },
  {
    name: "vibe-coach",
    title: "Coach",
    tagline: "Learn the words while you work.",
    description: "Learn the words while you work. /vibe-coach adds at most one short tip after an answer when you used a vague phrase, with the precise word to use.",
    covers: [
      "Turn it on once; it lasts for the conversation, and /vibe-coach off stops it",
      "After an answer, adds at most one short tip when you used a vague phrase",
      "Gives the precise word and an example sentence from your own situation",
      "Never changes or delays the answer, and never repeats a tip",
    ],
    whenToUse: "When you want to pick up the right words in your normal work, without stopping to look them up.",
    examples: [
      "/vibe-coach on",
      "/vibe-coach off",
    ],
    pairsWith: [
      { name: "vibe-word", why: "Read the full entry" },
      { name: "vibe-fix-prompt", why: "Rewrite a whole prompt" },
    ],
  },
  {
    name: "vibe-learn",
    title: "Learn",
    tagline: "Study the words in short lessons, or get a roadmap.",
    description: "Study the words in short lessons. /vibe-learn teaches a word, a topic, or the next set on your track, quizzes you, and plans a roadmap toward a field or a job.",
    covers: [
      "Builds a lesson of 3 to 7 words: meaning, the vague way people say it, and an example prompt",
      "Ends each lesson with a practice prompt from your own work and three check questions",
      "Plans a roadmap from core to your field, with one small real project per step",
      "Reads a job post you paste and places its words on the roadmap",
      "Quizzes you on words you learned, and can save your progress in your project",
    ],
    whenToUse: "When you want to study rather than finish a task: learn a topic, follow a track, prepare for a job, or check what you remember.",
    examples: [
      "next",
      "I want to get a job as a frontend developer, I have 5 hours a week",
      "teach me the words for databases",
      "quiz me",
    ],
    pairsWith: [
      { name: "vibe-word", why: "Look up one word fast" },
      { name: "vibe-coach", why: "Practice while you work" },
    ],
  },
]
