import type { Navigate } from "@/components/dictionary"
import { CopyBlock, linker } from "@/components/essay"

const INSTALL = "npx skills@latest add eliophan/vibe-words"
const BUILD = "git clone https://github.com/eliophan/vibe-words\nmkdir -p /path/to/your-project/.claude/skills\ncp -R vibe-words/skills/* /path/to/your-project/.claude/skills/"

const STEPS = [
  { skill: "vibe-brief", title: "Plan the feature.", when: "Before any code, it asks a few questions and writes the goal, steps, and what is out of scope." },
  { skill: "vibe-fix-prompt", title: "Sharpen each request.", when: "Before you send it, it rewrites the request with the precise words, from any language." },
  { skill: "vibe-bug-report", title: "Report what broke.", when: "When the agent keeps guessing, it collects the evidence into one report." },
  { skill: "vibe-explain", title: "Understand the answer.", when: "When a reply is full of jargon, it re-tells it in plain words." },
]

// Skills you reach for on their own, not as a step in a task.
const ANYTIME = [
  { skill: "vibe-word", when: "finds the word for something you can only describe." },
  { skill: "vibe-describe", when: "names what feels off about a screen." },
  { skill: "vibe-coach", when: "adds one short tip when you used a vague phrase, until you turn it off." },
]

// The skill you open to study, not to finish a task.
const STUDY = { skill: "vibe-learn", when: "teaches the words as short lessons with a practice prompt and a quiz, or plans a roadmap toward a field or a job." }

// One personal, zero-placeholder prompt anyone can paste into their agent right away.
const TRY_IT = "Based on this conversation and what you know about me, use vibe-words to pick the terms I would actually use most—especially things I tend to describe vaguely—and group them by topic. For each one, show what I might say -> the exact word, and one sentence on when to use it."

export function QuickStart({ onNavigate }: { onNavigate: Navigate }) {
  const link = linker(onNavigate)
  return (
    <article className="es quick-start">
      <header>
        <h1>Quick start</h1>
        <p className="es-lead">Eight skills for building with an AI coding agent: plan the feature, sharpen each request, report what breaks, and understand the answers. Three more help any time, and one teaches you.</p>
        <CopyBlock command text={INSTALL} />
      </header>

      <section aria-labelledby="qs-try">
        <h2 id="qs-try">Try it right now</h2>
        <p>Paste this into your agent right after installing—nothing to fill in.</p>
        <CopyBlock text={TRY_IT} />
      </section>

      <section aria-labelledby="qs-skills">
        <h2 id="qs-skills">The eight skills</h2>
        <p>Four follow a task from start to finish:</p>
        {STEPS.map(step => (
          <p key={step.skill}><a className="es-cmd" {...link(`skills/${step.skill}`)}>/{step.skill}</a> <strong>{step.title}</strong> {step.when}</p>
        ))}
        <p>Three help any time:</p>
        {ANYTIME.map(item => (
          <p key={item.skill}><a className="es-cmd" {...link(`skills/${item.skill}`)}>/{item.skill}</a> {item.when}</p>
        ))}
        <p>One is for studying:</p>
        <p><a className="es-cmd" {...link(`skills/${STUDY.skill}`)}>/{STUDY.skill}</a> {STUDY.when}</p>
      </section>

      <section aria-labelledby="qs-source">
        <h2 id="qs-source">Build from source</h2>
        <p>Each skill folder already carries the dictionary, so copying the folders is enough. Replace the path with your own project.</p>
        <CopyBlock text={BUILD} />
        <p className="es-note">Using an agent without skills? Give it <a href="/llms.txt">vibe-words.com/llms.txt</a> instead.</p>
      </section>

      <section aria-labelledby="qs-learn">
        <h2 id="qs-learn">Then learn the words</h2>
        <p>Start with Core, the words everyone needs first. Then pick the track for what you build, or search every track in All words.</p>
      </section>

      <nav className="es-end" aria-label="Where to go next">
        <p><span aria-hidden="true">→</span> <a {...link("sentences")}>Prompt sentences</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("vocabulary/core")}>Core words</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("vocabulary/all")}>All words</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("skills/vibe-brief")}>/vibe-brief</a></p>
      </nav>
    </article>
  )
}
