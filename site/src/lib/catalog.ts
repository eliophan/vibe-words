import { resolve } from "node:path"
import { loadDictionary } from "../../../tools/dictionary.ts"

export type ReferenceEntry = {
  slug: string
  title: string
  summary: string
  prompt: string
  aliases?: string[]
  cue?: string
}

export type Page = {
  id: string
  label: string
  description: string
  entries: ReferenceEntry[]
}

const groups = [
  {
    id: "context",
    label: "Give useful context",
    description: "Give your coding agent the instructions and context it needs.",
    terms: ["agents-md", "context-window"],
  },
  {
    id: "define",
    label: "Define the change",
    description: "Set the expected behavior and the limits before the agent edits.",
    terms: ["acceptance-criteria", "out-of-scope", "minimal-change", "plan-mode"],
  },
  {
    id: "verify",
    label: "Check & debug",
    description: "Inspect the patch, reproduce failures, and verify the result.",
    terms: ["git-diff", "regression-test", "reproduce", "verify-empirically"],
  },
  {
    id: "recovery",
    label: "Boundaries & recovery",
    description: "Keep access narrow and retain a way to undo a change.",
    terms: ["guardrails", "least-privilege", "git-revert"],
  },
]

const guides: Page[] = [
  {
    id: "setup",
    label: "Setup",
    description: "Prepare your project and find the checks that already exist.",
    entries: [
      {
        slug: "preview",
        title: "Build the skill preview",
        summary: "From the repository root, install the dictionary dependencies and build the local skill bundle.",
        prompt: "npm ci\nnpm run build -- --drafts",
      },
      {
        slug: "install",
        title: "Install the local skills",
        summary: "Refresh Word, Fix Prompt, Setup, and Coach in this repository's Claude Code project.",
        prompt: "npm run try",
      },
      {
        slug: "setup-skill",
        title: "/setup",
        summary: "Ask the agent to find the project instructions and verification commands before editing.",
        prompt: "/setup A failed save should keep the draft open and let the user retry. Find the relevant code and test command. Leave the files unchanged.",
      },
    ],
  },
  {
    id: "coaching",
    label: "Coaching",
    description: "Practice one move on a real task, then check what happened.",
    entries: [
      {
        slug: "coach-skill",
        title: "/coach",
        summary: "Get one next step based on the prompt, diff, or check you have.",
        prompt: "/coach I have a patch for failed saves. Help me pick one check before I accept it.",
      },
      {
        slug: "fix-prompt-skill",
        title: "/fix-prompt",
        summary: "Turn a vague request into one with an observable result and a clear scope.",
        prompt: "/fix-prompt Wait 250 ms after the last keystroke, then send one search request. Keep the API unchanged.",
      },
      {
        slug: "word-skill",
        title: "/word",
        summary: "Find the precise English term for a behavior you can describe.",
        prompt: "/word The check that makes sure a bug does not return after I fix it.",
      },
    ],
  },
]

export function loadCatalog() {
  const { entries, problems } = loadDictionary(resolve(process.cwd(), "../dictionary"))
  if (problems.length) {
    throw new Error(problems.map(({ file, message }) => `${file}: ${message}`).join("\n"))
  }
  const dictionary = new Map(entries.map(({ concept }) => [concept.slug, concept]))
  const lessons: Page[] = groups.map(({ terms, ...group }) => ({
    ...group,
    entries: terms.map(slug => {
      const term = dictionary.get(slug)
      if (!term || term.status === "draft") throw new Error(`Expected a reviewed term: ${slug}`)
      return {
        slug,
        title: term.term,
        summary: term.short_definition,
        prompt: term.example_prompt,
        aliases: [...term.aliases, ...term.vague_phrases],
        cue: term.vague_phrases[0],
      }
    }),
  }))
  const core: Page = {
    id: "core",
    label: "Core",
    description: "Precise words for working with a coding agent, from the first prompt to the final check.",
    entries: lessons.flatMap(({ entries }) => entries),
  }
  return { pages: [core, ...guides], lessons }
}
