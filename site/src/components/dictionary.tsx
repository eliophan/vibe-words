import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { ArrowUp, Menu, Moon, Search, Sun } from "lucide-react"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Overview } from "@/components/overview"
import { SkillPage } from "@/components/skill-page"
import { VocabularyPage, topicLabel } from "@/components/vocabulary-page"
import { WordPage } from "@/components/word-page"
import { QuickStart } from "@/components/guides"
import { MixedUp, Phrasebook, Sentences } from "@/components/phrasebook"
import { CollectionDetailPage, CollectionsPage } from "@/components/collections-page"
import { Elsewhere } from "@/components/elsewhere"

// Shown once the reader has scrolled about a screen down.
function ToTop() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  const top = () => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" })
    document.getElementById("main")?.focus({ preventScroll: true })
  }
  return (
    <button type="button" className="to-top" data-shown={shown || undefined} aria-hidden={!shown} tabIndex={shown ? 0 : -1} onClick={top}>
      <ArrowUp aria-hidden="true" /> Top
    </button>
  )
}
import type { Catalog } from "@/lib/catalog"
import catalogData from "virtual:catalog"
import { computeRoute, pageview } from "@vercel/analytics"
import { documentTitle, routeFromPath, routeHref, routesOf } from "@/lib/routes"
import { linker } from "@/components/essay"
import { allWords, referenceWords, REFERENCE, trackWords } from "@/lib/words"

type Theme = "light" | "dark"
export type Navigate = (route: string) => void

const PAGES = ["overview", "start", "phrasebook", "mixed-up", "sentences", "collections", "elsewhere"] as const
type Page = (typeof PAGES)[number]

type View =
  | { kind: "page"; page: Page }
  | { kind: "skill"; name: string }
  | { kind: "collection"; slug: string }
  | { kind: "vocabulary"; track: string; term?: string }

function parse(route: string, catalog: Catalog): View {
  const [path = ""] = route.split("#")
  const [section, id, term] = path.split("/")
  if (section === "skills" && catalog.skills.some(s => s.name === id)) return { kind: "skill", name: id }
  if (section === "collections" && id && catalog.collections.some(c => c.slug === id)) return { kind: "collection", slug: id }
  if (section === "vocabulary" && (id === "all" || catalog.tracks.some(t => t.id === id))) return { kind: "vocabulary", track: id, term }
  const page = PAGES.find(p => p === path)
  return { kind: "page", page: page ?? "overview" }
}

const viewRoute = (view: View) =>
  view.kind === "skill" ? `skills/${view.name}`
    : view.kind === "collection" ? "collections"
      : view.kind === "vocabulary" ? `vocabulary/${view.track}`
        : view.page

const TITLES = new Map(routesOf(catalogData).map(({ route, title }) => [route, title]))

export default function Dictionary({ initialRoute }: { initialRoute: string }) {
  const catalog: Catalog = catalogData
  const { tracks, skills } = catalog
  // The server already rendered this route, so the first client render matches it.
  const [route, setRoute] = useState(initialRoute)
  const [theme, setTheme] = useState<Theme | undefined>()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const searchTrigger = useRef<HTMLButtonElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const targetHash = useRef<string | undefined>(undefined)
  const view = parse(route, catalog)
  const current = viewRoute(view)

  const navigationGroups = [
    { label: "Get started", links: [{ route: "overview", label: "Overview" }, { route: "start", label: "Quick start" }, { route: "elsewhere", label: "Other skill sets" }] },
    { label: "Skills", links: skills.map(s => ({ route: `skills/${s.name}`, label: `/${s.name}` })) },
    { label: "Say it right", links: [{ route: "phrasebook", label: "Phrasebook" }, { route: "mixed-up", label: "Mixed-up words" }, { route: "sentences", label: "Prompt sentences" }] },
    { label: "Vocabulary", links: [{ route: "vocabulary/all", label: "All words" }, { route: "collections", label: "Collections" }, ...tracks.map(t => ({ route: `vocabulary/${t.id}`, label: t.label }))] },
  ]
  const words = useMemo(() => allWords(tracks), [tracks])
  // All words also lists the entries that are on no learning path.
  const everyWord = useMemo(() => [...words, ...referenceWords(catalog.reference)], [words, catalog.reference])

  useLayoutEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")
    // Back and forward buttons.
    const sync = () => {
      targetHash.current = location.hash ? location.hash.slice(1) : undefined
      setRoute(routeFromPath(location.pathname))
    }
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])

  useEffect(() => { document.title = documentTitle(TITLES.get(route) ?? "") }, [route])

  // The Analytics component in the page head counts the first load; pages opened inside the app are counted here.
  const countedRoute = useRef(initialRoute)
  useEffect(() => {
    if (route === countedRoute.current) return
    countedRoute.current = route
    // Same route grouping as the Analytics component uses for the first load.
    pageview({ route: computeRoute(location.pathname, route === "overview" ? {} : { route }), path: location.pathname })
  }, [route])

  useEffect(() => {
    if (targetHash.current) {
      const hash = targetHash.current
      targetHash.current = undefined
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
      return
    }
    if (!moveFocus.current) return
    requestAnimationFrame(() => {
      main.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0 })
      moveFocus.current = false
    })
  }, [route])

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")
      if (((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") || (event.key === "/" && !typing)) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", openSearch)
    return () => window.removeEventListener("keydown", openSearch)
  }, [])

  function chooseTheme(value: Theme) {
    setTheme(value)
    document.documentElement.classList.toggle("dark", value === "dark")
    document.documentElement.style.colorScheme = value
    try { localStorage.setItem("vibe-words-theme", value) } catch {}
    const url = new URL(location.href)
    if (url.searchParams.has("theme")) {
      url.searchParams.delete("theme")
      history.replaceState(null, "", url)
    }
  }

  const navigate: Navigate = next => {
    setMobileOpen(false)
    setSearchOpen(false)
    const [nextPath = "overview", hash] = next.split("#")
    const nextRoute = nextPath || "overview"
    if (nextRoute !== route) {
      targetHash.current = hash
      moveFocus.current = !hash
      history.pushState(null, "", routeHref(next))
      setRoute(nextRoute)
      return
    }
    if (hash) {
      history.pushState(null, "", routeHref(next))
      document.getElementById(hash)?.scrollIntoView()
      return
    }
    if (location.hash) history.pushState(null, "", routeHref(nextRoute))
    main.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    moveFocus.current = false
  }

  const link = linker(navigate)

  const navigation = (
    <nav aria-label="Site" className="library-nav">
      {navigationGroups.map(({ label, links }) => (
        <div className="nav-group" key={label}>
          <p>{label}</p>
          <ul role="list" aria-label={label}>
            {links.map(item => (
              <li key={item.route}>
                <a {...link(item.route)} aria-current={current === item.route ? "page" : undefined}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )

  const themeButton = (
    <Button variant="outline" size="icon-sm" className="header-control theme-switch" aria-label="Dark mode"
      aria-pressed={theme === "dark"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => chooseTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}>
      <Moon className="theme-moon" aria-hidden="true" />
      <Sun className="theme-sun" aria-hidden="true" />
    </Button>
  )

  const skill = view.kind === "skill" ? skills.find(s => s.name === view.name) : undefined
  const collection = view.kind === "collection" ? catalog.collections.find(c => c.slug === view.slug) : undefined
  const track = view.kind === "vocabulary" ? tracks.find(t => t.id === view.track) : undefined
  const page = view.kind === "page" ? view.page : undefined
  // A word page belongs to the list it was opened from, so previous and next stay in that list.
  const list = view.kind === "vocabulary"
    ? track ? { words: trackWords(track), route: `vocabulary/${track.id}`, label: track.label } : { words: everyWord, route: "vocabulary/all", label: "All words" }
    : undefined
  const listWord = view.kind === "vocabulary" && view.term ? list?.words.find(w => w.slug === view.term) : undefined

  return (
    <div className="docs-shell">
      <a className="skip-link" href="#main" onClick={event => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
      <header className="site-header">
        <div className="toolbar">
          <a className="home-mark" aria-label="vibe-words overview" {...link("overview")}>
            <Logo />
          </a>
          <div className="toolbar-actions">
            {themeButton}
            <Button ref={searchTrigger} variant="outline" size="sm" className="header-control search-trigger"
              aria-label="Search words and skills" aria-keyshortcuts="Meta+K Control+K /"
              onClick={() => setSearchOpen(true)}>
              <Search data-icon="inline-start" aria-hidden="true" />
              <span>Search</span>
              <kbd aria-hidden="true">⌘ K</kbd>
            </Button>
            <a className="header-setup" {...link("start")}>Quick start</a>
          </div>
          <Button ref={menuTrigger} variant="ghost" size="icon-sm" className="header-control mobile-toggle" aria-label="Open navigation"
            aria-haspopup="dialog" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </header>
      <aside className="desktop-sidebar">{navigation}</aside>
      <div className="docs-main">
        <main className="reading-column" id="main" ref={main} tabIndex={-1}>
          {skill ? <SkillPage key={skill.name} skill={skill} skills={skills} words={words} onNavigate={navigate} />
            : collection ? <CollectionDetailPage key={collection.slug} collection={collection} words={everyWord} onNavigate={navigate} />
            : view.kind === "vocabulary" && list && listWord ? (
              <WordPage key={listWord.slug} word={listWord} list={list.words} listRoute={list.route} listLabel={list.label}
                words={everyWord} names={catalog.names} onNavigate={navigate} />
            )
            : track ? <VocabularyPage key={track.id} title={track.label} description={track.description} words={trackWords(track)} route={`vocabulary/${track.id}`} onNavigate={navigate} />
            : view.kind === "vocabulary" ? (
              <VocabularyPage key="all" title="All words" words={everyWord} route="vocabulary/all" onNavigate={navigate}
                description="Every word in the dictionary. Learning-path words come first, in path order, then the rest from A to Z."
                fields={[...tracks.map(t => ({ id: t.id, label: t.label })), REFERENCE]} />
            )
            : page === "start" ? <QuickStart onNavigate={navigate} />
            : page === "phrasebook" ? <Phrasebook words={everyWord} onNavigate={navigate} />
            : page === "mixed-up" ? <MixedUp words={everyWord} onNavigate={navigate} />
            : page === "sentences" ? <Sentences groups={catalog.sentences} words={everyWord} collections={catalog.collections} onNavigate={navigate} />
            : page === "collections" ? <CollectionsPage collections={catalog.collections} words={everyWord} onNavigate={navigate} />
            : page === "elsewhere" ? <Elsewhere onNavigate={navigate} />
            : <Overview tracks={tracks} skills={skills} total={everyWord.length} onNavigate={navigate} />}
          <footer className="es-footer">
            By <a href="https://x.com/eliophan" rel="noreferrer">Elio on X</a> · Source on <a href="https://github.com/eliophan/vibe-words" rel="noreferrer">GitHub</a>
          </footer>
        </main>
      </div>
      <ToTop />
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="mobile-sidebar">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="drawer-heading">
            <span className="home-mark" aria-hidden="true"><Logo /></span>
          </div>
          {navigation}
          <div className="drawer-actions">
            <Button variant="outline" className="header-control search-trigger" aria-label="Search words and skills" onClick={() => {
              setMobileOpen(false)
              setSearchOpen(true)
            }}>
              <Search aria-hidden="true" /> Search
            </Button>
            {themeButton}
          </div>
        </SheetContent>
      </Sheet>
      <CommandDialog
        title="Search"
        description="Find a word or a skill."
        open={searchOpen}
        onOpenChange={open => {
          setSearchOpen(open)
          if (!open) {
            const trigger = searchTrigger.current?.getClientRects().length ? searchTrigger.current : menuTrigger.current
            trigger?.focus()
          }
        }}
      >
        <Command>
          <CommandInput placeholder="Search words, topics, and skills…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Skills">
              {skills.map(s => (
                <CommandItem key={s.name} value={`/${s.name}`} keywords={[s.title, s.tagline]}
                  onSelect={() => navigate(`skills/${s.name}`)}>
                  <code>/{s.name}</code><span className="search-hint">{s.tagline}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Collections">
              {catalog.collections.map(c => (
                <CommandItem key={c.slug} value={`collection ${c.title} ${c.slug}`} keywords={[c.summary, ...c.terms]}
                  onSelect={() => navigate(`collections/${c.slug}`)}>
                  <span>{c.title}</span><span className="search-hint">{c.terms.length} words</span>
                </CommandItem>
              ))}
            </CommandGroup>
            {tracks.map(t => (
              <CommandGroup key={t.id} heading={t.label}>
                {t.steps.flatMap(step => step.terms.map(term => (
                  <CommandItem key={`${t.id}-${term.slug}`} value={`${t.id} ${term.term} ${term.slug}`}
                    keywords={[term.definition, ...term.topics.map(topicLabel), ...term.aliases, ...term.vague]}
                    onSelect={() => navigate(`vocabulary/${t.id}/${term.slug}`)}>
                    <span>{term.term}</span>
                    {term.sense && <span className="search-hint">{term.sense}</span>}
                  </CommandItem>
                )))}
              </CommandGroup>
            ))}
            <CommandGroup heading="More words">
              {catalog.reference.map(term => (
                <CommandItem key={`ref-${term.slug}`} value={`ref ${term.term} ${term.slug}`}
                  keywords={[term.definition, ...term.topics.map(topicLabel), ...term.aliases, ...term.vague]}
                  onSelect={() => navigate(`vocabulary/all/${term.slug}`)}>
                  <span>{term.term}</span>
                  {term.sense && <span className="search-hint">{term.sense}</span>}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
