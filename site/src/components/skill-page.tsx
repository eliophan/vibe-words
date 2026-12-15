import type { SkillPage as Skill } from "@/lib/catalog"
import type { Word } from "@/lib/words"
import type { Navigate } from "@/components/dictionary"
import { CopyBlock, Markdown, Reveal, TermMatcher, linker, wordRoute } from "@/components/essay"

type Props = { skill: Skill; skills: Skill[]; words: Word[]; onNavigate: Navigate }

export function SkillPage({ skill, skills, words, onNavigate }: Props) {
  const link = linker(onNavigate)
  const showcase = skill.showcase
  const model = showcase && showcase.model[0].toUpperCase() + showcase.model.slice(1)
  const pairs = skill.pairsWith.filter(pair => skills.some(s => s.name === pair.name))
  const found = showcase ? TermMatcher.distinct(words, showcase.after) : 0
  const terms = new TermMatcher(words, w => link(wordRoute(w)))

  return (
    <article className="es skill-essay">
      <header>
        <h1><span className="es-cmd">/{skill.name}</span></h1>
        <p className="es-lead">{skill.tagline}</p>
        <CopyBlock text={`npx skills@latest add eliophan/vibe-words --skill ${skill.name}`}
          view={<>npx skills@latest add eliophan/vibe-words --skill <span className="es-nowrap">{skill.name}</span></>} />
        <p className="es-note">Installs only this skill. Not available yet: the repository is private until the first release.</p>
        {skill.covers.map(line => <p key={line} className="es-cover">{line}.</p>)}
      </header>

      <section aria-labelledby="sk-when">
        <h2 id="sk-when">When to use it</h2>
        <p>{skill.whenToUse}</p>
      </section>

      {showcase && (
        <section aria-labelledby="sk-changes">
          <h2 id="sk-changes">What it returns</h2>
          <p>
            This request went to {model} with <span className="es-cmd">{showcase.command ?? `/${skill.name}`}</span>. The answer is below as returned.
            Dictionary words in it light up as you reach them; each one links to its entry.
          </p>
          <figure className="es-fig es-request">
            <figcaption className="es-fig-label">[ the request ]</figcaption>
            <p>{showcase.input}</p>
          </figure>
          <Reveal className="es-answer" label={`the answer · ${found} dictionary ${found === 1 ? "word" : "words"}`}>
            <Markdown text={showcase.after} terms={terms} />
          </Reveal>
        </section>
      )}

      <section aria-labelledby="sk-examples">
        <h2 id="sk-examples">Example prompts</h2>
        {skill.examples.map(example => <CopyBlock key={example} text={`/${skill.name} ${example}`} />)}
      </section>

      {pairs.length > 0 && (
        <p className="es-related">
          Works well with {pairs.map((pair, i) => (
            <span key={pair.name}>{i > 0 && (i === pairs.length - 1 ? " and " : ", ")}<a className="es-cmd" {...link(`skills/${pair.name}`)}>/{pair.name}</a> ({pair.why.toLowerCase()})</span>
          ))}.
        </p>
      )}
    </article>
  )
}
