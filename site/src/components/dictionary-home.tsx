import { ArrowRight } from "lucide-react"
import type { MouseEvent } from "react"
import { PromptExample } from "@/components/prompt-example"
import type { Page } from "@/lib/catalog"

export function DictionaryHome({ lessons, onNavigate }: { lessons: Page[]; onNavigate: (page: string) => void }) {
  const [first, ...next] = lessons
  const example = first?.entries[0]

  function openLesson(event: MouseEvent<HTMLAnchorElement>, lesson: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(lesson)
  }

  return (
    <div className="dictionary-home">
      <header className="home-intro">
        <h1>Core learning path</h1>
        <p className="page-description">Learn how to guide an AI coding agent through a change, from giving it context to checking the result.</p>
      </header>
      {first && (
        <section className="featured-lesson" aria-labelledby="featured-lesson-title">
          <div className="featured-lesson-intro">
            <p className="lesson-position">Lesson 1 of {lessons.length}</p>
            <h2 id="featured-lesson-title">{first.label}</h2>
            <p className="featured-lesson-summary">{first.description}</p>
            <a className="start-lesson" href={`#${first.id}`} onClick={event => openLesson(event, first.id)}>
              Start lesson <ArrowRight aria-hidden="true" />
            </a>
          </div>
          {example && (
            <div className="featured-lesson-example">
              <p>Try this prompt</p>
              <PromptExample value={example.prompt} label={example.title} />
              <p className="featured-lesson-terms">
                <span>In this lesson</span>
                {first.entries.map(entry => (
                  <a key={entry.slug} href={`#${first.id}/${entry.slug}`}>{entry.title}</a>
                ))}
              </p>
            </div>
          )}
        </section>
      )}
      {next.length > 0 && (
        <section className="home-next" aria-labelledby="home-next-title">
          <h2 id="home-next-title">Up next</h2>
          <ol className="lesson-sequence" start={2} role="list">
            {next.map((lesson, index) => (
              <li key={lesson.id}>
                <a href={`#${lesson.id}`} className="lesson-next-link" onClick={event => openLesson(event, lesson.id)}>
                  <span className="lesson-step" aria-hidden="true">{index + 2}</span>
                  <div>
                    <h3>{lesson.label}</h3>
                    <p>{lesson.description}</p>
                  </div>
                  <ArrowRight className="lesson-next-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
