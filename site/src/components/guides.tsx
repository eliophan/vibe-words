import type { Navigate } from "@/components/dictionary"
import { CopyBlock, Emphasize, Reveal, linker } from "@/components/essay"

const INSTALL = "npx skills@latest add eliophan/vibe-words"
const BUILD = "npm ci\nnode tools/vw.ts build --drafts\nmkdir -p /path/to/your-project/.claude/skills\ncp -R .cache/drafts/skills/* /path/to/your-project/.claude/skills/"
// A hand-written example, not recorded output. Each skill appears once, in the order you would use them.
const CHAIN = "/vibe-brief a way to save a draft of a post, then stop so I can answer your questions. Once I approve the brief, run /vibe-fix-prompt on the first step and make the change. If something breaks, write a /vibe-bug-report before trying a fix. Use /vibe-explain on any answer I don't follow"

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

export function QuickStart({ onNavigate }: { onNavigate: Navigate }) {
  const link = linker(onNavigate)
  let n = 0
  return (
    <article className="es quick-start">
      <header>
        <h1>Quick start</h1>
        <p className="es-lead">Seven skills for building with an AI coding agent: plan the feature, sharpen each request, report what breaks, and understand the answers. Three more help any time.</p>
        <CopyBlock command text={INSTALL} />
      </header>

      <section aria-labelledby="qs-chain">
        <h2 id="qs-chain">One prompt, four steps</h2>
        <p>On a real task, in a project you build with an AI agent, you can run the skills one by one or chain them in one prompt like this:</p>
        <Reveal label="one prompt, four skills">
          <div className="es-prose-mono"><p><Emphasize text={CHAIN} spans={STEPS.map(s => `/${s.skill}`)} next={() => n++} /></p></div>
        </Reveal>
        {STEPS.map(step => (
          <p key={step.skill}><a className="es-cmd" {...link(`skills/${step.skill}`)}>/{step.skill}</a> <strong>{step.title}</strong> {step.when}</p>
        ))}
        <p>Any time:</p>
        {ANYTIME.map(item => (
          <p key={item.skill}><a className="es-cmd" {...link(`skills/${item.skill}`)}>/{item.skill}</a> {item.when}</p>
        ))}
      </section>

      <section aria-labelledby="qs-source">
        <h2 id="qs-source">Build from source</h2>
        <p>Run these in the vibe-words repository. Replace the path with your own project.</p>
        <CopyBlock text={BUILD} />
        <p className="es-note"><code>--drafts</code> is needed because no words are verified yet. Using an agent without skills? Give it <code>.cache/drafts/fallback/llms.txt</code> instead.</p>
      </section>

      <section aria-labelledby="qs-learn">
        <h2 id="qs-learn">Then learn the words</h2>
        <p>Start with Core, the words everyone needs first. Then pick the track for what you build, or search every track in All words.</p>
      </section>

      <nav className="es-end" aria-label="Where to go next">
        <p><span aria-hidden="true">→</span> <a {...link("vocabulary/core")}>Core words</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("vocabulary/all")}>All words</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("skills/vibe-brief")}>/vibe-brief</a></p>
      </nav>
    </article>
  )
}
