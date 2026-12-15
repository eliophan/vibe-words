import { useEffect, useRef, useState } from "react"
import { ArrowRight, Menu, Moon, Search, Sun, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { PromptExample } from "@/components/prompt-example"
import { DictionaryHome } from "@/components/dictionary-home"
import type { Page } from "@/lib/catalog"

type Theme = "light" | "dark"

function pageLink(page: string, entry?: string) {
  return entry ? `#${page}/${entry}` : `#${page}`
}

export default function Dictionary({ pages, lessons }: { pages: Page[]; lessons: Page[] }) {
  const [route, setRoute] = useState("core")
  const [theme, setTheme] = useState<Theme | undefined>()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const searchTrigger = useRef<HTMLButtonElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const [sectionId, entryId] = route.split("/")
  const entryLesson = sectionId === "core" && entryId
    ? lessons.find(lesson => lesson.entries.some(entry => entry.slug === entryId))
    : undefined
  const selected = entryLesson ?? [...pages, ...lessons].find(page => page.id === sectionId) ?? pages[0]
  const isHome = selected.id === "core"
  const installCommand = pages.find(page => page.id === "setup")?.entries.find(entry => entry.slug === "install")?.prompt
  const navigationGroups = [
    { label: "Get started", links: pages },
    { label: "Core path", links: lessons },
  ]
  const searchGroups = [...lessons, ...pages.filter(page => page.id !== "core")]

  useEffect(() => {
    const sync = () => setRoute(location.hash.slice(1) || "core")
    sync()
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useEffect(() => {
    if (!moveFocus.current && !entryId) return
    const target = entryId ? document.getElementById(`entry-${entryId}`) : main.current
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: "start" })
    moveFocus.current = false
  }, [route, entryId])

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

  function navigate(page: string, entry?: string) {
    const hash = pageLink(page, entry)
    setMobileOpen(false)
    setSearchOpen(false)
    moveFocus.current = true
    if (location.hash === hash) {
      const target = entry ? document.getElementById(`entry-${entry}`) : main.current
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ block: "start" })
      moveFocus.current = false
    } else {
      location.hash = hash
    }
  }

  const navigation = (
    <nav aria-label="Library" className="library-nav">
      {navigationGroups.map(({ label, links }) => (
        <div className="nav-group" key={label}>
          <p>{label}</p>
          <ul role="list" aria-label={label}>
            {links.map(page => (
              <li key={page.id}>
                <a href={pageLink(page.id)} aria-current={selected.id === page.id ? "page" : undefined}
                  onClick={event => { event.preventDefault(); navigate(page.id) }}>{page.label}</a>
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

  return (
    <div className="docs-shell">
      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault()
        main.current?.focus()
      }}>Skip to content</a>
      <header className="site-header">
        <a className="header-announcement" href="#core" onClick={event => { event.preventDefault(); navigate("core") }}>
          New to vibe coding? Start with Core <ArrowRight aria-hidden="true" />
        </a>
        <div className="toolbar">
          <a href="#core" className="home-mark" aria-label="vibe-words home"
            onClick={event => { event.preventDefault(); navigate("core") }}>
            <Terminal aria-hidden="true" />
          </a>
          <div className="toolbar-actions">
            {themeButton}
            <Button ref={searchTrigger} variant="outline" size="sm" className="header-control search-trigger"
              aria-label="Search dictionary" aria-keyshortcuts="Meta+K Control+K /"
              onClick={() => setSearchOpen(true)}>
              <Search data-icon="inline-start" aria-hidden="true" />
              <span>Search</span>
              <kbd aria-hidden="true">⌘ K</kbd>
            </Button>
            <a className="header-setup" href="#setup" onClick={event => { event.preventDefault(); navigate("setup") }}>
              Setup
            </a>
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
        {isHome ? <DictionaryHome lessons={lessons} installCommand={installCommand} /> : (
          <>
            <h1>{selected.label}</h1>
            <p className="page-description">{selected.description}</p>
            <div className="entry-section">
              {selected.entries.map(entry => (
                <article className="entry" id={`entry-${entry.slug}`} key={entry.slug} tabIndex={-1}>
                  <div className="entry-copy">
                    <h2>{entry.title}</h2>
                    <p>{entry.summary}</p>
                    {entry.cue && <p className="entry-cue">Use when you mean “{entry.cue}”.</p>}
                  </div>
                  <PromptExample value={entry.prompt} label={entry.title} />
                </article>
              ))}
            </div>
          </>
        )}
        </main>
      </div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="mobile-sidebar">
          <SheetTitle className="sr-only">Library navigation</SheetTitle>
          <div className="drawer-heading">
            <span className="home-mark" aria-hidden="true"><Terminal /></span>
          </div>
          {navigation}
          <div className="drawer-actions">
            <Button variant="outline" className="header-control search-trigger" aria-label="Search dictionary" onClick={() => {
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
        title="Search dictionary"
        description="Find a term, prompt, or guide."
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
          <CommandInput placeholder="Search terms and prompts…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {searchGroups.map(group => (
              <CommandGroup key={group.id} heading={group.label}>
                {group.entries.map(entry => (
                  <CommandItem key={entry.slug} value={`${entry.title} ${entry.slug}`}
                    keywords={[entry.summary, entry.prompt, ...(entry.aliases ?? [])]}
                    onSelect={() => navigate(group.id, entry.slug)}>
                    <span>{entry.title}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
