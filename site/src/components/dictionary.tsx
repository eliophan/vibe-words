import { useEffect, useRef, useState } from "react"
import { BookOpen, ChevronRight, MessageSquare, Moon, PanelLeft, Search, Sun, Terminal, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PromptExample } from "@/components/prompt-example"
import type { Page } from "@/lib/catalog"

type Theme = "light" | "dark"

const pageIcons: Partial<Record<string, LucideIcon>> = { core: BookOpen, setup: Terminal, coaching: MessageSquare }

function pageLink(page: string, entry?: string) {
  return entry ? `#${page}/${entry}` : `#${page}`
}

export default function Dictionary({ pages, lessons }: { pages: Page[]; lessons: Page[] }) {
  const [route, setRoute] = useState("core")
  const [theme, setTheme] = useState<Theme | undefined>()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const main = useRef<HTMLElement>(null)
  const searchTrigger = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const [sectionId, entryId] = route.split("/")
  const selected = [...pages, ...lessons].find(page => page.id === sectionId) ?? pages[0]
  const groups = selected.id === "core" ? lessons : [selected]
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
    <>
      <a href="#core" className="wordmark" onClick={event => { event.preventDefault(); navigate("core") }}>vibe-words</a>
      <nav aria-label="Library" className="library-nav">
        <div className="nav-group">
          {pages.map(page => {
            const Icon = pageIcons[page.id]
            return (
              <a key={page.id} href={pageLink(page.id)} aria-current={selected.id === page.id ? "page" : undefined}
                onClick={event => { event.preventDefault(); navigate(page.id) }}>
                {Icon && <Icon aria-hidden="true" />}
                {page.label}
              </a>
            )
          })}
        </div>
        <div className="nav-group">
          <p>Core path</p>
          {lessons.map(lesson => (
            <a key={lesson.id} href={pageLink(lesson.id)} aria-current={selected.id === lesson.id ? "page" : undefined}
              onClick={event => { event.preventDefault(); navigate(lesson.id) }}>{lesson.label}</a>
          ))}
        </div>
      </nav>
    </>
  )

  return (
    <div className="docs-shell" data-collapsed={!sidebarOpen}>
      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault()
        main.current?.focus()
      }}>Skip to content</a>
      <aside className="desktop-sidebar">{navigation}</aside>
      <div className="docs-main">
        <header className="toolbar">
          <div className="toolbar-context">
            <Button variant="ghost" size="icon-sm" className="desktop-toggle" aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(value => !value)}>
              <PanelLeft aria-hidden="true" />
            </Button>
            <Button variant="ghost" size="icon-sm" className="mobile-toggle" aria-label="Open navigation"
              aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
              <PanelLeft aria-hidden="true" />
            </Button>
            <span className="toolbar-label">{lessons.includes(selected) ? "Core" : selected.label}</span>
            {lessons.includes(selected) && <ChevronRight className="breadcrumb-chevron" aria-hidden="true" />}
            {lessons.includes(selected) && <span className="toolbar-label toolbar-section">{selected.label}</span>}
          </div>
          <div className="toolbar-actions">
            <Button ref={searchTrigger} variant="outline" size="sm" className="search-trigger" aria-label="Search dictionary"
              onClick={() => setSearchOpen(true)}>
              <Search data-icon="inline-start" aria-hidden="true" />
              <span>Search</span>
              <kbd aria-hidden="true">⌘ K</kbd>
            </Button>
            <ToggleGroup aria-label="Color theme" value={theme ? [theme] : []} onValueChange={values => {
              const [value] = values
              if (value === "light" || value === "dark") chooseTheme(value)
            }} className="theme-switch" size="sm">
              <ToggleGroupItem value="light" aria-label="Light theme" title="Light theme"><Sun aria-hidden="true" /></ToggleGroupItem>
              <ToggleGroupItem value="dark" aria-label="Dark theme" title="Dark theme"><Moon aria-hidden="true" /></ToggleGroupItem>
            </ToggleGroup>
          </div>
        </header>
        <main className="reading-column" id="main" ref={main} tabIndex={-1}>
          <h1>{selected.label}</h1>
          <p className="page-description">{selected.description}</p>
          {groups.map(group => (
            <section className="entry-section" key={group.id} aria-labelledby={selected.id === "core" ? `label-${group.id}` : undefined}>
              {selected.id === "core" && <h2 id={`label-${group.id}`}>{group.label}</h2>}
              {group.entries.map(entry => (
                <article className="entry" id={`entry-${entry.slug}`} key={entry.slug} tabIndex={-1}>
                  <div className="entry-copy">
                    {selected.id === "core" ? <h3>{entry.title}</h3> : <h2>{entry.title}</h2>}
                    <p>{entry.summary}</p>
                    {entry.cue && <p className="entry-cue">Use when you mean “{entry.cue}”.</p>}
                  </div>
                  <PromptExample value={entry.prompt} label={entry.title} />
                </article>
              ))}
            </section>
          ))}
        </main>
      </div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="mobile-sidebar">
          <SheetTitle className="sr-only">Library navigation</SheetTitle>
          {navigation}
        </SheetContent>
      </Sheet>
      <CommandDialog
        title="Search dictionary"
        description="Find a term, prompt, or guide."
        open={searchOpen}
        onOpenChange={open => {
          setSearchOpen(open)
          if (!open) searchTrigger.current?.focus()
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
