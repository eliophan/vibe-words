import type { Word } from "@/lib/words"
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
        <p className="es-note">Not available yet: the repository is private until the first release. Until then, build the skills from source.</p>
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

export function HowChecked({ words }: { words: Word[] }) {
  // Said only while it is true of every word in the dictionary.
  const allRead = words.length > 0 && words.every(word => word.status !== "draft")
  return (
    <article className="es">
      <header>
        <h1>How words are checked</h1>
        <p className="es-lead">Each entry is checked against real sources before it is marked reviewed.</p>
      </header>
      <p><strong>Automatic checks.</strong> Every entry must have a valid format, links between entries that resolve, and source URLs that answer.</p>
      {allRead && <p><strong>A second reader.</strong> A different model or person read the sources for each of the {words.length} words here and agreed with the definition, the root cause, and where the name comes from.</p>}
      <h2>Sources</h2>
      <p>Every source is a real page that was opened, and it can name the claim it backs.</p>
      <p>Where a name comes from needs a source. If none explains it, the entry says the history is not documented. A coiner or a date is never invented.</p>
      <p>Pronunciation is shown only when it was checked.</p>
    </article>
  )
}

export function ForAiTools({ words }: { words: Word[] }) {
  const sample = words[0]
  const example = sample && JSON.stringify({
    slug: sample.slug, term: sample.term, definition: sample.definition, track: sample.track, level: sample.level, topics: sample.topics,
  }, null, 2)
  return (
    <article className="es">
      <header>
        <h1>For AI tools</h1>
        <p className="es-lead">The same words, in forms an agent or a script can read.</p>
      </header>

      <h2><code>/vocabulary.json</code></h2>
      <p>Every dictionary word with its definition, aliases, level, and topics. Words on a learning path also carry their track and step.</p>
      {example && <CopyBlock text={example} />}

      <h2><code>llms.txt</code> and <code>llms-full.txt</code></h2>
      <p>For tools without skills. <code>llms.txt</code> is a short index, and <code>llms-full.txt</code> holds the whole dictionary in one file. Both are written by the build into <code>fallback/</code>, or <code>.cache/drafts/fallback/</code> for a <code>--drafts</code> build.</p>

      <h2>Skills</h2>
      <p>Each skill folder bundles the dictionary it needs under <code>references/</code>, so an agent can look words up without the network.</p>
    </article>
  )
}
