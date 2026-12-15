// The Overview home page. Dictionary rows and the recorded rewrite are read from data, so the quoted text stays verbatim.
import { useMemo } from "react"
import type { SkillPage, TrackPage } from "@/lib/catalog"
import { allWords } from "@/lib/words"
import type { Navigate } from "@/components/dictionary"
import { CopyBlock, Emphasize, Reveal, Swap, WordLink, WordWall, linker, wordRoute } from "@/components/essay"

// `total` counts every dictionary word; `tracks` holds only the learning path.
type Props = { tracks: TrackPage[]; skills: SkillPage[]; total: number; onNavigate: Navigate }

// [slug, which recorded vague phrase]. The phrase and the AI mistake are quoted from each entry.
const ROWS: [string, number][] = [["layout-shift", 0], ["race-condition", 1], ["idempotent", 0], ["debounce", 0]]

// Exact spans of the recorded rewrite to emphasize. A span is shown only if the recording contains it.
const HIGHLIGHTS = ["sends a request on every keystroke", "Debounce", "minimal change", "Verify empirically", "Show me the diff"]

const WALL_PER_TRACK = 6

const TRACK_SUMMARY: Record<string, string> = {
  core: "covers describing a task, inspecting changes, and checking fixes.",
  web: "covers screens, layout, and interactions.",
  backend: "covers APIs, databases, and handling failures.",
  app: "covers building and shipping mobile apps.",
  game: "covers game loops, controls, and how play feels.",
  "ai-image-video": "covers generating and editing images and video.",
  "ai-writing-marketing": "covers copy, landing pages, and testing changes.",
  "ai-data-analysis": "covers cleaning data, examining it, and choosing charts.",
}

const SKILL_LINES: Record<string, string> = {
  "vibe-fix-prompt": "checks a request before you send it and rewrites it, from any language, into precise English. It keeps to what you asked and explains each new term in your language.",
  "vibe-word": "finds the English term for something you can only describe, explains it in your language, and gives you an example prompt. If the dictionary has no match, it says “not in vibe-words yet”.",
  "vibe-explain": "re-tells a jargon-heavy AI answer in plain words and lists the terms in it worth learning.",
  "vibe-describe": "turns a feeling such as “it looks cheap” into named design properties and a prompt that changes only those.",
  "vibe-brief": "asks a few questions, then writes a brief with the goal, steps, acceptance criteria, and what is out of scope.",
  "vibe-bug-report": "collects what happened, what you expected, the steps, and the logs, and writes one report the agent can fix from.",
  "vibe-coach": "stays on for the conversation and adds at most one short tip when you used a vague phrase.",
}

export function Overview({ tracks, skills, total, onNavigate }: Props) {
  const words = useMemo(() => allWords(tracks), [tracks])
  const bySlug = useMemo(() => new Map(words.map(w => [w.slug, w])), [words])
  const link = linker(onNavigate)
  const W = ({ slug, children }: { slug: string; children?: React.ReactNode }) => {
    const word = bySlug.get(slug)
    return word ? <WordLink word={word} link={link(wordRoute(word))}>{children}</WordLink> : <>{children}</>
  }
  const S = ({ name }: { name: string }) => <a className="es-cmd" {...link(`skills/${name}`)}>/{name}</a>

  const rows = ROWS.flatMap(([slug, i]) => {
    const word = bySlug.get(slug)
    return word?.vague[i] && word.mistake ? [{ word, phrase: word.vague[i] }] : []
  })
  const recording = skills.find(s => s.name === "vibe-fix-prompt")?.showcase
  const rewrite = recording?.after.match(/```\n?([\s\S]*?)```/)?.[1]?.trim()
  // The wall shows the first few words of each track, mixed together, so it stays the same size as the dictionary grows.
  const byTrack = [...Map.groupBy(words, w => w.track).values()].map(list => list.slice(0, WALL_PER_TRACK))
  const sample = Array.from({ length: WALL_PER_TRACK }, (_, row) => byTrack.flatMap(list => list[row] ?? [])).flat()

  return (
    <article className="overview es">
      <header className="es-hero">
        <h1>vibe-words</h1>
        <p>An English dictionary and seven skills for building software with AI coding agents. Learn the words for describing a problem, asking for a change, and checking the result.</p>
        <CopyBlock command text="npx skills@latest add eliophan/vibe-words" />
        <p className="es-note">Adds /vibe-fix-prompt, /vibe-word, /vibe-explain, /vibe-describe, /vibe-brief, /vibe-bug-report, and /vibe-coach to your coding agent.</p>
        {words.length > 0 && <WordWall sample={sample} label={`${total} words · ${byTrack.length} tracks`} link={word => link(wordRoute(word))}
          allLink={link("vocabulary/all")} allLabel={`→ all ${total} words`} />}
        <p>Start with what you can already describe. Each dictionary entry gives you a definition, an example prompt, and a mistake to watch for. The skills help you find and use those words while you work.</p>
        <p className="es-go"><span aria-hidden="true">→</span> <a {...link("vocabulary/core")}>Start with Core</a></p>
      </header>

      {rows.length > 0 && (
        <section aria-labelledby="es-word">
          <h2 id="es-word">One word changes the fix</h2>
          <p>“Make search less laggy” could mean typing feels slow or search results take too long to arrive. Say which behavior you see and what you want to happen. A technical term can give the agent a place to start.</p>
          <Swap label="what you say → the word"
            rows={rows.map(({ word, phrase }) => ({ key: word.slug, phrase, term: <a {...link(wordRoute(word))}>{word.term}</a> }))} />
          <p>Without the word, the agent fills the gap with a guess. Each entry records the guess it tends to make:</p>
          {rows.map(({ word }) => <p key={word.slug}><W slug={word.slug} />. {word.mistake}</p>)}
          <p>If you can describe something and want to know what it's called, try <S name="vibe-word" />.</p>
        </section>
      )}

      <section aria-labelledby="es-describe">
        <h2 id="es-describe">Describe what happens</h2>
        <p><strong>Where it happens.</strong> Name the page, action, or file you know. Ask the agent to find the relevant code if you only know the screen.</p>
        <p><strong>What happens now.</strong> Give the steps, input, and any error text so the agent can <W slug="reproduce" /> the problem.</p>
        <p><strong>What you expect.</strong> Describe what should happen when it works. Include a case such as empty input or a failed request if it matters.</p>
        <p><strong>What should stay the same.</strong> Name nearby behavior the agent should preserve.</p>
        <p>For example, say:</p>
        <CopyBlock text="On the profile page, change the name and click Save while the server is returning an error. The form closes and I lose the name I typed. Keep the form open with the name still in it. Keep the save API as it is." />
      </section>

      {recording && rewrite && (
        <section aria-labelledby="es-rewrite">
          <h2 id="es-rewrite">A search prompt, rewritten</h2>
          <p>Someone typed <q>{recording.input}</q> and ran it through <a className="es-cmd" {...link("skills/vibe-fix-prompt")}>{recording.command ?? "/vibe-fix-prompt"}</a>. This is the prompt it wrote, exactly as returned.</p>
          <Reveal className="es-fig" label="the rewritten prompt">
            <div className="es-prose-mono">
              {(() => { let n = 0; return rewrite.split(/\n\s*\n/).map(paragraph => <p key={paragraph}><Emphasize text={paragraph} spans={HIGHLIGHTS} next={() => n++} /></p>) })()}
            </div>
          </Reveal>
          <p>The rewrite names a technique, limits the edit, and asks for one request containing the full query after typing stops. It assumes each keystroke sends a request. Check that assumption in your project and replace <code>[WAIT_MS]</code> with the delay you want before using the prompt.</p>
        </section>
      )}

      <section aria-labelledby="es-loop">
        <h2 id="es-loop">Before, during, and after you ask</h2>
        <p><strong>Before you ask.</strong> Decide what you want to see when the task is done. In an unfamiliar project, ask the agent to read the project instructions and find the relevant checks.</p>
        <p><strong>While you ask.</strong> Start with one change you can check. If pressing Enter could either run the search immediately or wait for the delay, decide which behavior you want.</p>
        <p><strong>After it answers.</strong> Run the steps from your request. If the result differs from what you expected, share the step that failed and what you saw.</p>
      </section>

      <section aria-labelledby="es-mistakes">
        <h2 id="es-mistakes">Mistakes to catch</h2>
        <p><strong>Guessing the cause.</strong> Ask the agent to reproduce the failure and show where it happens before proposing a fix.</p>
        <p><strong>Letting a small task grow.</strong> A search fix can pick up an unrelated layout cleanup. Read the <W slug="git-diff">diff</W> and ask how each edit serves the request.</p>
        <p><strong>Checking the wrong thing.</strong> A passing build tells you that the project builds. To check a search fix, watch the requests while you type. A <W slug="regression-test" /> can check the same behavior on later changes.</p>
        <p><strong>Taking an invented option at face value.</strong> An agent can suggest a setting the installed library has never provided. That's a <W slug="hallucination" />. Ask it to check the docs for your version and flag anything it cannot confirm.</p>
      </section>

      <section aria-labelledby="es-skills">
        <h2 id="es-skills">Skills for your coding agent</h2>
        {skills.filter(s => SKILL_LINES[s.name]).map(s => <p key={s.name}><S name={s.name} /> {SKILL_LINES[s.name]}</p>)}
        <p>Install them with the command at the top of this page once the repository is public. Until then, <a {...link("start")}>Quick start</a> has instructions for building from source.</p>
      </section>

      <section aria-labelledby="es-tracks">
        <h2 id="es-tracks">Choose a vocabulary track</h2>
        <p>Start with Core for words you can use on your next task, or choose the track that fits what you're building.</p>
        {tracks.filter(t => TRACK_SUMMARY[t.id]).map(t => <p key={t.id}><a {...link(`vocabulary/${t.id}`)}>{t.label}</a> {TRACK_SUMMARY[t.id]}</p>)}
      </section>

      <nav className="es-end" aria-label="Where to start">
        <p><span aria-hidden="true">→</span> <a {...link("start")}>Quick start</a></p>
        <p><span aria-hidden="true">→</span> <a {...link("vocabulary/all")}>{total ? `All ${total} words` : "All words"}</a></p>
      </nav>
      <p className="es-note es-license">Code under MIT, dictionary text under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noreferrer">CC BY 4.0</a>. Source on <a href="https://github.com/eliophan/vibe-words" rel="noreferrer">GitHub</a>.</p>
    </article>
  )
}
