// Other skill sets and workflows worth knowing. Every repository, skill name and install command below was
// checked on GitHub (repository description, skills folder and README) on the date in CHECKED.
import type { Navigate } from "@/components/dictionary"
import { CopyBlock, linker } from "@/components/essay"

const CHECKED = "December 16, 2026"

type Pick = { title: string; by: string; repo: string; blurb: string; install: string; note?: string }
type Group = { title: string; lead: string; picks: Pick[] }

const GROUPS: Group[] = [
  {
    title: "Find more skills",
    lead: "Start here when you need a skill for something new.",
    picks: [
      {
        title: "npx skills", by: "Vercel", repo: "vercel-labs/skills",
        blurb: "The installer every command on this site uses. It installs skills from any repository into Claude Code, Codex, Cursor and other agents, and it can search for skills by topic. Its site, skills.sh, ranks skills by installs.",
        install: "npx skills find",
      },
    ],
  },
  {
    title: "Whole workflows",
    lead: "Sets that cover a whole task: plan it, build it in small steps, test it, review it.",
    picks: [
      {
        title: "Superpowers", by: "Jesse Vincent (obra)", repo: "obra/superpowers",
        blurb: "Describes itself as a complete development method for coding agents. Skills include brainstorming, writing-plans, test-driven-development, systematic-debugging and verification-before-completion, so the agent plans before it codes and proves it is done.",
        install: "/plugin install superpowers@claude-plugins-official", note: "Inside Claude Code. The README covers other agents.",
      },
      {
        title: "Skills for Real Engineers", by: "Matt Pocock", repo: "mattpocock/skills",
        blurb: "Small skills you combine. grill-me questions you about a plan until it holds up, to-spec turns a chat into a spec, and tdd, prototype, triage and handoff cover the rest of the loop. Several of them are among the most installed on skills.sh.",
        install: "npx skills@latest add mattpocock/skills",
      },
      {
        title: "Agent Skills", by: "Addy Osmani", repo: "addyosmani/agent-skills",
        blurb: "26 skills for production-quality work, from spec-driven-development and planning-and-task-breakdown to security-and-hardening, performance-optimization and shipping-and-launch.",
        install: "npx skills add addyosmani/agent-skills",
      },
      {
        title: "pstack", by: "Poteto (Lauren Tan), ported by Michael Denyer", repo: "michael-denyer/pstack-claude",
        blurb: "Strict agent workflows: architect before coding, test-driven development, adversarial review and proof that the work runs. This port brings them to Claude Code, Codex, Gemini and many other agents.",
        install: "/plugin marketplace add michael-denyer/pstack-claude", note: "Inside Claude Code, then install the pstack plugin.",
      },
    ],
  },
  {
    title: "Spec-first methods",
    lead: "Bigger than a skill set: a way of working where the spec comes first and the code follows it.",
    picks: [
      {
        title: "Spec Kit", by: "GitHub", repo: "github/spec-kit",
        blurb: "A toolkit for spec-driven development: a specification carried through planning, implementation and convergence. Run specify init in a project to set it up for your agent.",
        install: "uv tool install specify-cli",
      },
      {
        title: "BMad Method", by: "BMad Code", repo: "bmad-code-org/BMAD-METHOD",
        blurb: "Specialist agents for product, UX, architecture and tickets. Small changes go straight to one build step; larger work grows into shared specs and plans, so assumptions are written down instead of guessed.",
        install: "claude plugin install bmad-method --marketplace bmad-code-org/bmad-plugins",
      },
    ],
  },
  {
    title: "Design and interface",
    lead: "For screens that look made on purpose, not generated.",
    picks: [
      {
        title: "Anthropic skills", by: "Anthropic", repo: "anthropics/skills",
        blurb: "The public examples from the makers of Claude. frontend-design is among the most installed skills on skills.sh; the same repository has docx, pdf, pptx and xlsx skills, and skill-creator for writing your own.",
        install: "/plugin marketplace add anthropics/skills", note: "Inside Claude Code.",
      },
      {
        title: "Skills for Designers and Engineers", by: "Emil Kowalski", repo: "emilkowalski/skills",
        blurb: "Interface craft: fix-layout-shift, pick-ui-library, animation-vocabulary, review-animations, prototype and more. Pairs well with /vibe-describe when you can feel that something is off but cannot name it.",
        install: "npx skills@latest add emilkowalski/skills",
      },
      {
        title: "Taste Skill", by: "Leonxlnx", repo: "Leonxlnx/taste-skill",
        blurb: "Gives a coding agent art direction: reference images and a browser check, instead of the generic look AI pages tend to have.",
        install: "npx skills add Leonxlnx/taste-skill",
      },
      {
        title: "Vercel agent skills", by: "Vercel", repo: "vercel-labs/agent-skills",
        blurb: "react-best-practices, web-design-guidelines, composition-patterns and deploy-to-vercel, from the team behind Next.js.",
        install: "npx skills add vercel-labs/agent-skills",
      },
    ],
  },
  {
    title: "Security",
    lead: "AI writes code fast, and it can write a hole just as fast.",
    picks: [
      {
        title: "Security audit", by: "Cloudflare", repo: "cloudflare/security-audit-skill",
        blurb: "A multi-phase security audit where each finding is checked independently before it is reported. It needs an agent that can run sub-agents.",
        install: "git clone https://github.com/cloudflare/security-audit-skill.git", note: "Then give your agent the README and ask it to install the skill, as the README says.",
      },
      {
        title: "Trail of Bits skills", by: "Trail of Bits", repo: "trailofbits/skills",
        blurb: "Skills for security research, finding vulnerabilities and audit workflows, from the security firm Trail of Bits.",
        install: "/plugin marketplace add trailofbits/skills", note: "Inside Claude Code.",
      },
    ],
  },
  {
    title: "From the makers of your tools",
    lead: "Official skills, written by the teams that build the tool, so the agent uses today's API instead of one it half remembers.",
    picks: [
      {
        title: "Supabase", by: "Supabase", repo: "supabase/agent-skills",
        blurb: "supabase and supabase-postgres-best-practices, for apps built on Supabase and Postgres.",
        install: "npx skills add supabase/agent-skills",
      },
      {
        title: "Remotion", by: "Remotion", repo: "remotion-dev/skills",
        blurb: "Skills for making videos with code in React: captions, rendering, best practices and more.",
        install: "npx skills add remotion-dev/skills",
      },
      {
        title: "Android", by: "Android", repo: "android/skills",
        blurb: "Guidance from the Android team, by topic: Jetpack Compose, navigation, performance, testing, security, Wear and more.",
        install: "/plugin marketplace add android/skills", note: "Inside Claude Code.",
      },
    ],
  },
]

export function Elsewhere({ onNavigate }: { onNavigate: Navigate }) {
  const link = linker(onNavigate)
  const total = GROUPS.reduce((n, group) => n + group.picks.length, 0)
  return (
    <article className="es elsewhere">
      <header>
        <h1>Other skill sets</h1>
        <p className="es-lead">{total} skill sets and workflows from around the world that are worth knowing. vibe-words gives you the words to say what you want; these teach the agent how to work.</p>
        <p className="es-note">Each one links to its repository. Checked {CHECKED}.</p>
      </header>

      {GROUPS.map(group => (
        <section key={group.title} aria-label={group.title}>
          <h2>{group.title}</h2>
          <p>{group.lead}</p>
          {group.picks.map(pick => (
            <div className="ew-pick" key={pick.repo}>
              <h3>{pick.title}</h3>
              <p>{pick.blurb}</p>
              <CopyBlock command text={pick.install} />
              <p className="ew-source">
                {pick.note && <>{pick.note} </>}By {pick.by} · <a href={`https://github.com/${pick.repo}`} target="_blank" rel="noreferrer">{pick.repo}</a>
              </p>
            </div>
          ))}
        </section>
      ))}

      <section aria-label="Questions">
        <h2>Questions</h2>
        <h3>Can I use these with vibe-words?</h3>
        <p>Yes. They do different jobs. A workflow skill tells the agent to plan, test and review; <a className="es-cmd" {...link("skills/vibe-fix-prompt")}>/vibe-fix-prompt</a> and the dictionary help you say clearly what to build in the first place.</p>
        <h3>Is it safe to install a skill?</h3>
        <p>A skill is instructions your agent follows, sometimes with scripts it can run. Read its SKILL.md before you install it, and prefer sets from people and teams you know.</p>
      </section>
    </article>
  )
}
