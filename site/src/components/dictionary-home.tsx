import { ArrowRight, Braces, ClipboardCheck, FileText, Fingerprint, GitCompareArrows, ListChecks, Scan, ShieldCheck, Terminal, Undo2, ZoomIn, type LucideIcon } from "lucide-react"
import { PromptExample } from "@/components/prompt-example"
import type { Page } from "@/lib/catalog"

const termIcons: Partial<Record<string, LucideIcon>> = {
  "agents-md": FileText,
  "context-window": Braces,
  "acceptance-criteria": ListChecks,
  "out-of-scope": Scan,
  "minimal-change": GitCompareArrows,
  "plan-mode": ClipboardCheck,
  "git-diff": GitCompareArrows,
  "regression-test": ShieldCheck,
  reproduce: Terminal,
  "verify-empirically": ZoomIn,
  guardrails: ShieldCheck,
  "least-privilege": Fingerprint,
  "git-revert": Undo2,
}

export function DictionaryHome({ lessons, installCommand }: { lessons: Page[]; installCommand?: string }) {
  const termCount = lessons.reduce((count, lesson) => count + lesson.entries.length, 0)
  const featured = lessons.flatMap(lesson => lesson.entries
    .filter(entry => ["context-window", "acceptance-criteria", "git-diff"].includes(entry.slug))
    .map(entry => ({ entry, lesson })))

  return (
    <div className="dictionary-home">
      <div className="home-intro">
        <div>
          <h1>A dictionary for<br className="home-title-break" /> vibe coding</h1>
          <p className="page-description">Find the right words to direct a coding agent, explain what should change, and check what it built.</p>
          {installCommand && (
            <div className="home-install">
              <p>Install the skills from your local checkout</p>
              <PromptExample value={installCommand} label="installing the skills" />
            </div>
          )}
        </div>
        <ul className="home-prompt-index" aria-label="Find a term by what you mean">
          {featured.map(({ entry, lesson }) => (
            <li key={entry.slug}>
              <a href={`#${lesson.id}/${entry.slug}`}>
                <span>{entry.cue}</span>
                <ArrowRight aria-hidden="true" />
                <code>{entry.title}</code>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <section className="home-library" aria-labelledby="home-library-title">
        <header className="home-library-heading">
          <h2 id="home-library-title">Core dictionary <span>{termCount} terms</span></h2>
          <p>Follow the steps in order, or jump straight to the term you need.</p>
        </header>
        {lessons.map(lesson => (
          <section key={lesson.id} className="home-lesson" aria-labelledby={`home-${lesson.id}`}>
            <div className="home-lesson-heading">
              <h3 id={`home-${lesson.id}`}><a href={`#${lesson.id}`}>{lesson.label}</a></h3>
              <p>{lesson.description}</p>
            </div>
            <ul className="home-cards" role="list">
              {lesson.entries.map(entry => {
                const Icon = termIcons[entry.slug] ?? Terminal
                return (
                  <li key={entry.slug}>
                    <a className="home-card" href={`#${lesson.id}/${entry.slug}`}>
                      <span className="home-card-art" aria-hidden="true"><Icon strokeWidth={1.5} /></span>
                      <div className="home-card-text">
                        <h4>{entry.title}</h4>
                        <p>{entry.summary}</p>
                      </div>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </section>
    </div>
  )
}
