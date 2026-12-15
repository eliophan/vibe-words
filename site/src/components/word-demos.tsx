// "See it": a frontend word shown twice, without the idea and with it. Each demo is plain CSS and matches the
// entry's own definition; it shows the idea and states no numbers or rules. Words without a demo show nothing.
import { Copy, Mail, Trash2 } from "lucide-react"

type Side = { label: string; node: React.ReactNode }

const Button = ({ style, children = "Save changes" }: { style?: React.CSSProperties; children?: React.ReactNode }) =>
  <span className="wd-button" style={style}>{children}</span>
const Block = ({ style }: { style?: React.CSSProperties }) => <span className="wd-block" style={style} />
const Lines = ({ n = 3, style }: { n?: number; style?: React.CSSProperties }) => (
  <span className="wd-lines" style={style}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ width: `${[92, 78, 60, 84][i % 4]}%` }} />)}</span>
)
const PARAGRAPH = "Good spacing between lines lets the eye move from the end of one line to the start of the next without losing its place."
const NUMBERS = ["1,111.11", "8,888.88", "1,181.81"]

function Stack({ light, dark }: { light: number; dark: number }) {
  return (
    <span className="wd-stack">
      <span className="wd-layer wd-layer-light" style={{ zIndex: light }}>z-index {light}</span>
      <span className="wd-layer wd-layer-dark" style={{ zIndex: dark }}>z-index {dark}</span>
    </span>
  )
}

function Field({ label, gapAfter }: { label: string; gapAfter: number }) {
  return (
    <span className="wd-field" style={{ marginBottom: gapAfter }}>
      <span className="wd-field-label">{label}</span>
      <span className="wd-field-input" />
    </span>
  )
}


// A small screen: a phone (tall) or a browser window (wide). Children are laid out top to bottom.
const Screen = ({ phone, children, style }: { phone?: boolean; children?: React.ReactNode; style?: React.CSSProperties }) =>
  <span className={phone ? "wd-screen wd-phone" : "wd-screen"} style={style}>{children}</span>
const Bar = ({ w = 70, h = 7, style }: { w?: number | string; h?: number; style?: React.CSSProperties }) =>
  <span className="wd-bar" style={{ width: typeof w === "number" ? `${w}%` : w, height: h, ...style }} />
const Toggle = ({ on }: { on: boolean }) => <span className="wd-toggle" data-on={on || undefined}><span /></span>
const PASTEL = ["oklch(0.9 0.06 75)", "oklch(0.88 0.06 25)", "oklch(0.9 0.06 150)", "oklch(0.88 0.06 300)"]
const VIVID = ["oklch(0.7 0.17 75)", "oklch(0.62 0.21 25)", "oklch(0.63 0.17 150)", "oklch(0.58 0.18 300)"]
const MASONRY = [46, 30, 58, 36, 50, 26]
const Settings = ({ all }: { all: boolean }) => (
  <span className="wd-list">
    <span className="wd-list-row">Notifications <Toggle on /></span>
    <span className="wd-list-row">Dark mode <Toggle on={false} /></span>
    {all ? <><span className="wd-list-row">Proxy server <Toggle on={false} /></span><span className="wd-list-row">Debug logs <Toggle on={false} /></span><span className="wd-list-row">Cache size <Toggle on /></span></>
      : <span className="wd-list-more">Show advanced ▾</span>}
  </span>
)

const DEMOS: Record<string, [Side, Side]> = {
  padding: [
    { label: "little padding", node: <Button style={{ padding: "2px 4px" }} /> },
    { label: "more padding", node: <Button style={{ padding: "10px 18px" }} /> },
  ],
  margin: [
    { label: "no margin", node: <span className="wd-row"><Block style={{ margin: 0 }} /><Block style={{ margin: 0 }} /></span> },
    { label: "margin around each box", node: <span className="wd-row"><Block style={{ margin: 10 }} /><Block style={{ margin: 10 }} /></span> },
  ],
  "gap-css": [
    { label: "no gap", node: <span className="wd-grid" style={{ gap: 0 }}>{Array.from({ length: 6 }, (_, i) => <Block key={i} />)}</span> },
    { label: "gap between items", node: <span className="wd-grid" style={{ gap: 10 }}>{Array.from({ length: 6 }, (_, i) => <Block key={i} />)}</span> },
  ],
  spacing: [
    { label: "cramped", node: <span className="wd-card" style={{ padding: 4, gap: 2 }}><b>Plan</b><Lines n={2} /><Button style={{ padding: "2px 6px" }}>Choose</Button></span> },
    { label: "even spacing", node: <span className="wd-card" style={{ padding: 16, gap: 12 }}><b>Plan</b><Lines n={2} /><Button style={{ padding: "6px 12px" }}>Choose</Button></span> },
  ],
  "negative-space": [
    { label: "crowded", node: <span className="wd-card" style={{ padding: 4, gap: 3 }}><b>Welcome back</b><Lines n={4} /><Button style={{ padding: "2px 6px" }}>Continue</Button></span> },
    { label: "room to breathe", node: <span className="wd-card" style={{ padding: 22, gap: 14 }}><b>Welcome back</b><Lines n={2} /><Button style={{ padding: "6px 12px" }}>Continue</Button></span> },
  ],
  "proximity-design": [
    { label: "evenly spaced", node: <span className="wd-form"><Field label="Name" gapAfter={14} /><Field label="Email" gapAfter={0} /></span> },
    { label: "label close to its field", node: <span className="wd-form wd-form-tight"><Field label="Name" gapAfter={22} /><Field label="Email" gapAfter={0} /></span> },
  ],
  "alignment-layout": [
    { label: "ragged edges", node: <span className="wd-column"><Block style={{ width: 120, marginLeft: 0 }} /><Block style={{ width: 90, marginLeft: 34 }} /><Block style={{ width: 110, marginLeft: 14 }} /></span> },
    { label: "one shared edge", node: <span className="wd-column"><Block style={{ width: 120 }} /><Block style={{ width: 90 }} /><Block style={{ width: 110 }} /></span> },
  ],
  contrast: [
    { label: "low contrast", node: <p className="wd-text" style={{ color: "color-mix(in oklch, var(--foreground) 28%, var(--background))" }}>Your order has shipped.</p> },
    { label: "high contrast", node: <p className="wd-text">Your order has shipped.</p> },
  ],
  "high-contrast": [
    { label: "small difference", node: <span className="wd-chip" style={{ color: "color-mix(in oklch, var(--foreground) 45%, var(--background))", background: "color-mix(in oklch, var(--foreground) 25%, var(--background))" }}>Sign in</span> },
    { label: "large difference", node: <span className="wd-chip" style={{ color: "var(--background)", background: "var(--foreground)" }}>Sign in</span> },
  ],
  "z-index": [
    { label: "dark card on top", node: <Stack light={0} dark={1} /> },
    { label: "light card on top", node: <Stack light={2} dark={1} /> },
  ],
  "border-radius": [
    { label: "square corners", node: <Block style={{ width: 120, height: 80, borderRadius: 0 }} /> },
    { label: "rounded corners", node: <Block style={{ width: 120, height: 80, borderRadius: 16 }} /> },
  ],
  "aspect-ratio": [
    { label: "1:1", node: <Block style={{ height: 90, width: "auto", aspectRatio: "1 / 1" }} /> },
    { label: "16:9", node: <Block style={{ height: 90, width: "auto", aspectRatio: "16 / 9" }} /> },
  ],
  kerning: [
    { label: "kerning off", node: <p className="wd-display" style={{ fontKerning: "none" }}>AV To</p> },
    { label: "kerning on", node: <p className="wd-display" style={{ fontKerning: "normal" }}>AV To</p> },
  ],
  "tracking-typography": [
    { label: "default tracking", node: <p className="wd-caps">New arrivals</p> },
    { label: "wider tracking", node: <p className="wd-caps" style={{ letterSpacing: "0.18em" }}>New arrivals</p> },
  ],
  "leading-typography": [
    { label: "tight leading", node: <p className="wd-para" style={{ lineHeight: 1.05 }}>{PARAGRAPH}</p> },
    { label: "comfortable leading", node: <p className="wd-para" style={{ lineHeight: 1.6 }}>{PARAGRAPH}</p> },
  ],
  "line-length": [
    { label: "long lines", node: <p className="wd-para wd-para-small" style={{ maxWidth: "none" }}>{PARAGRAPH} {PARAGRAPH}</p> },
    { label: "shorter lines", node: <p className="wd-para wd-para-small" style={{ maxWidth: "22ch" }}>{PARAGRAPH}</p> },
  ],
  "type-scale": [
    { label: "one size for everything", node: <span className="wd-type"><b style={{ fontSize: 14 }}>Pricing</b><span style={{ fontSize: 14 }}>Pick the plan that fits.</span><small style={{ fontSize: 14 }}>Cancel any time.</small></span> },
    { label: "a size for each job", node: <span className="wd-type"><b style={{ fontSize: 22 }}>Pricing</b><span style={{ fontSize: 14 }}>Pick the plan that fits.</span><small style={{ fontSize: 11.5 }}>Cancel any time.</small></span> },
  ],
  "information-hierarchy": [
    { label: "everything looks equal", node: <span className="wd-type"><span style={{ fontSize: 14 }}>Invoice #2041</span><span style={{ fontSize: 14 }}>Due in 3 days</span><span style={{ fontSize: 14 }}>$120.00</span></span> },
    { label: "the important part stands out", node: <span className="wd-type"><small style={{ fontSize: 12 }}>Invoice #2041</small><b style={{ fontSize: 24 }}>$120.00</b><span style={{ fontSize: 13 }}>Due in 3 days</span></span> },
  ],
  "visual-weight": [
    { label: "equal weight", node: <span className="wd-row wd-gap"><Button style={{ padding: "6px 12px", background: "transparent", color: "var(--foreground)", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }}>Cancel</Button><Button style={{ padding: "6px 12px", background: "transparent", color: "var(--foreground)", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }}>Delete</Button></span> },
    { label: "one action pulls the eye", node: <span className="wd-row wd-gap"><Button style={{ padding: "6px 12px", background: "transparent", color: "var(--foreground)", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }}>Cancel</Button><Button style={{ padding: "6px 12px" }}>Delete</Button></span> },
  ],
  serif: [
    { label: "sans-serif", node: <p className="wd-display" style={{ fontFamily: "var(--font-sans, system-ui)" }}>Hamburg</p> },
    { label: "serif", node: <p className="wd-display">Hamburg</p> },
  ],
  "sans-serif": [
    { label: "serif", node: <p className="wd-display">Hamburg</p> },
    { label: "sans-serif", node: <p className="wd-display" style={{ fontFamily: "var(--font-sans, system-ui)" }}>Hamburg</p> },
  ],
  "tabular-numbers": [
    { label: "proportional digits", node: <span className="wd-numbers">{NUMBERS.map(n => <span key={n}>{n}</span>)}</span> },
    { label: "tabular digits", node: <span className="wd-numbers" style={{ fontVariantNumeric: "tabular-nums" }}>{NUMBERS.map(n => <span key={n}>{n}</span>)}</span> },
  ],
  "overflow-css": [
    { label: "content spills out", node: <span className="wd-overflow" style={{ overflow: "visible" }}><Lines n={4} /><Lines n={4} /></span> },
    { label: "content clipped to the box", node: <span className="wd-overflow" style={{ overflow: "hidden" }}><Lines n={4} /><Lines n={4} /></span> },
  ],
  "focus-state": [
    { label: "no visible focus", node: <Button style={{ padding: "6px 12px" }} /> },
    { label: "focus ring", node: <Button style={{ padding: "6px 12px", outline: "2px solid var(--wd-accent)", outlineOffset: 3 }} /> },
  ],
  "hover-state": [
    { label: "resting", node: <span className="wd-chip" style={{ boxShadow: "inset 0 0 0 1px var(--wd-rule)" }}>Settings</span> },
    { label: "pointer over it", node: <span className="wd-chip" style={{ boxShadow: "inset 0 0 0 1px var(--wd-rule)", background: "var(--wd-fill)" }}>Settings<span className="wd-pointer" aria-hidden="true">↖</span></span> },
  ],
  badge: [
    { label: "without a badge", node: <span className="wd-icon"><Mail aria-hidden="true" /></span> },
    { label: "with a badge", node: <span className="wd-icon"><Mail aria-hidden="true" /><span className="wd-badge">3</span></span> },
  ],
  skeleton: [
    { label: "blank while loading", node: <span className="wd-card wd-card-wide" style={{ minHeight: 86 }} /> },
    { label: "skeleton while loading", node: <span className="wd-card wd-card-wide"><span className="wd-skel-row"><span className="wd-skel-circle" /><Lines n={2} /></span><Lines n={2} /></span> },
  ],
  "empty-state": [
    { label: "nothing shown", node: <span className="wd-card wd-card-wide" style={{ minHeight: 86 }}><b>Projects</b></span> },
    { label: "an empty state", node: <span className="wd-card wd-card-wide" style={{ gap: 8 }}><b>Projects</b><small>No projects yet.</small><Button style={{ padding: "4px 10px" }}>New project</Button></span> },
  ],
  "gradient-color": [
    { label: "solid color", node: <Block style={{ width: 140, height: 80, background: "var(--wd-accent)" }} /> },
    { label: "gradient", node: <Block style={{ width: 140, height: 80, background: "linear-gradient(90deg, var(--wd-accent), oklch(0.62 0.2 25))" }} /> },
  ],
  monochrome: [
    { label: "several colors", node: <span className="wd-row wd-gap">{["oklch(0.7 0.15 75)", "oklch(0.62 0.2 25)", "oklch(0.65 0.15 150)", "oklch(0.6 0.15 300)"].map(c => <span key={c} className="wd-swatch" style={{ background: c }} />)}</span> },
    { label: "one color, lighter and darker", node: <span className="wd-row wd-gap">{[0.9, 0.78, 0.66, 0.52].map(l => <span key={l} className="wd-swatch" style={{ background: `oklch(${l} 0.13 75)` }} />)}</span> },
  ],
  "dark-mode": [
    { label: "light theme", node: <span className="wd-theme" style={{ background: "oklch(0.98 0 0)", color: "oklch(0.2 0 0)" }}><b>Inbox</b><small>3 new messages</small></span> },
    { label: "dark theme", node: <span className="wd-theme" style={{ background: "oklch(0.2 0 0)", color: "oklch(0.95 0 0)" }}><b>Inbox</b><small>3 new messages</small></span> },
  ],
  "layout-shift": [
    { label: "the button jumped when the image loaded", node: <Screen><Block style={{ width: "100%", height: 46 }} /><Bar w={80} /><span className="wd-shifted"><span className="wd-ghost">Buy now</span><Button style={{ padding: "4px 10px" }}>Buy now</Button></span></Screen> },
    { label: "space kept for the image: nothing moves", node: <Screen><Block style={{ width: "100%", height: 46 }} /><Bar w={80} /><Button style={{ padding: "4px 10px" }}>Buy now</Button></Screen> },
  ],
  "toggle-switch": [
    { label: "off", node: <span className="wd-list-row wd-solo">Email alerts <Toggle on={false} /></span> },
    { label: "on", node: <span className="wd-list-row wd-solo">Email alerts <Toggle on /></span> },
  ],
  accordion: [
    { label: "all sections closed", node: <span className="wd-list">{["Shipping", "Returns", "Payment"].map(t => <span key={t} className="wd-list-row">{t} <i>▸</i></span>)}</span> },
    { label: "one section open", node: <span className="wd-list"><span className="wd-list-row">Shipping <i>▾</i></span><span className="wd-list-body"><Bar w={90} /><Bar w={70} /></span><span className="wd-list-row">Returns <i>▸</i></span><span className="wd-list-row">Payment <i>▸</i></span></span> },
  ],
  tab: [
    { label: "first tab selected", node: <span className="wd-tabs"><span className="wd-tab-row"><b data-on>Account</b><b>Billing</b><b>Team</b></span><Bar w={85} /><Bar w={60} /></span> },
    { label: "second tab selected", node: <span className="wd-tabs"><span className="wd-tab-row"><b>Account</b><b data-on>Billing</b><b>Team</b></span><Bar w={50} /><Bar w={75} /><Bar w={40} /></span> },
  ],
  tooltip: [
    { label: "an icon on its own", node: <span className="wd-tip-wrap"><span className="wd-iconbutton"><Copy aria-hidden="true" /></span></span> },
    { label: "a tooltip on hover", node: <span className="wd-tip-wrap"><span className="wd-tip">Copy link</span><span className="wd-iconbutton"><Copy aria-hidden="true" /></span></span> },
  ],
  toast: [
    { label: "after saving, nothing", node: <Screen><Bar w={50} h={9} /><Bar w={90} /><Bar w={75} /></Screen> },
    { label: "a toast confirms it", node: <Screen><Bar w={50} h={9} /><Bar w={90} /><Bar w={75} /><span className="wd-toast">Changes saved</span></Screen> },
  ],
  modal: [
    { label: "the page", node: <Screen><Bar w={50} h={9} /><Bar w={90} /><Bar w={75} /><Bar w={85} /></Screen> },
    { label: "a modal blocks the page", node: <Screen><Bar w={50} h={9} /><Bar w={90} /><Bar w={75} /><Bar w={85} /><span className="wd-dim" /><span className="wd-dialog"><b>Rename file</b><span className="wd-field-input" /></span></Screen> },
  ],
  "confirmation-dialog": [
    { label: "the action runs at once", node: <Button style={{ padding: "6px 12px" }}>Delete project</Button> },
    { label: "it asks first", node: <span className="wd-dialog wd-dialog-solo"><b>Delete this project?</b><small>This cannot be undone.</small><span className="wd-row wd-gap"><span className="wd-chip wd-chip-line">Cancel</span><Button style={{ padding: "5px 10px" }}>Delete</Button></span></span> },
  ],
  dropdown: [
    { label: "closed", node: <span className="wd-select">Sort: Newest <i>▾</i></span> },
    { label: "open", node: <span className="wd-select-wrap"><span className="wd-select">Sort: Newest <i>▴</i></span><span className="wd-menu"><span data-on>Newest</span><span>Oldest</span><span>Most popular</span></span></span> },
  ],
  breadcrumb: [
    { label: "only the page title", node: <span className="wd-type"><b style={{ fontSize: 18 }}>Billing</b></span> },
    { label: "a trail back up", node: <span className="wd-type"><small className="wd-crumbs">Home <i>/</i> Settings <i>/</i></small><b style={{ fontSize: 18 }}>Billing</b></span> },
  ],
  avatar: [
    { label: "name only", node: <span className="wd-person"><span>Mai Tran</span></span> },
    { label: "with an avatar", node: <span className="wd-person"><span className="wd-avatar">MT</span><span>Mai Tran</span></span> },
  ],
  card: [
    { label: "loose content", node: <span className="wd-type"><b>Basic plan</b><small>For one person.</small><Button style={{ padding: "4px 10px", marginTop: 6 }}>Choose</Button></span> },
    { label: "grouped in a card", node: <span className="wd-card wd-card-wide"><b>Basic plan</b><small>For one person.</small><Button style={{ padding: "4px 10px" }}>Choose</Button></span> },
  ],
  icon: [
    { label: "a text label", node: <span className="wd-chip wd-chip-line">Delete</span> },
    { label: "an icon", node: <span className="wd-iconbutton" aria-label="Delete"><Trash2 aria-hidden="true" /></span> },
  ],
  "loading-state": [
    { label: "no sign of progress", node: <Button style={{ padding: "6px 14px" }}>Save</Button> },
    { label: "a loading state", node: <Button style={{ padding: "6px 14px", opacity: 0.7 }}><span className="wd-spinner" />Saving…</Button> },
  ],
  "error-state": [
    { label: "the failure is silent", node: <span className="wd-form"><span className="wd-field"><span className="wd-field-label">Email</span><span className="wd-field-input" /></span><Button style={{ padding: "5px 10px", marginTop: 10, justifySelf: "start" }}>Save</Button></span> },
    { label: "an error state", node: <span className="wd-form"><span className="wd-field"><span className="wd-field-label">Email</span><span className="wd-field-input" style={{ boxShadow: "inset 0 0 0 1.5px oklch(0.62 0.21 25)" }} /></span><small className="wd-error">Couldn't save. Check your connection and try again.</small><Button style={{ padding: "5px 10px", marginTop: 6, justifySelf: "start" }}>Try again</Button></span> },
  ],
  "touch-target": [
    { label: "only the icon responds", node: <span className="wd-target"><span className="wd-target-area" style={{ inset: 0 }} />✕</span> },
    { label: "a larger area responds", node: <span className="wd-target"><span className="wd-target-area" style={{ inset: -14 }} />✕</span> },
  ],
  "progressive-disclosure": [
    { label: "every option at once", node: <Settings all /> },
    { label: "the essentials first", node: <Settings all={false} /> },
  ],
  "bottom-sheet": [
    { label: "the screen", node: <Screen phone><Bar w={60} h={9} /><Bar w={90} /><Bar w={80} /><Bar w={85} /></Screen> },
    { label: "a bottom sheet", node: <Screen phone><Bar w={60} h={9} /><Bar w={90} /><Bar w={80} /><span className="wd-dim" /><span className="wd-sheet"><span className="wd-grabber" /><b>Share</b><Bar w={80} /><Bar w={60} /></span></Screen> },
  ],
  "navigation-drawer": [
    { label: "drawer closed", node: <Screen phone><span className="wd-menu-icon">☰</span><Bar w={90} /><Bar w={80} /><Bar w={85} /></Screen> },
    { label: "drawer open", node: <Screen phone><span className="wd-menu-icon">☰</span><Bar w={90} /><Bar w={80} /><Bar w={85} /><span className="wd-dim" /><span className="wd-drawer"><b>Menu</b><Bar w={70} /><Bar w={60} /><Bar w={75} /></span></Screen> },
  ],
  sidebar: [
    { label: "main content only", node: <Screen><Bar w={50} h={9} /><Bar w={90} /><Bar w={75} /></Screen> },
    { label: "with a sidebar", node: <Screen style={{ gridTemplateColumns: "34% 1fr", display: "grid", alignItems: "start" }}><span className="wd-side"><Bar w={80} /><Bar w={60} /><Bar w={70} /></span><span className="wd-col"><Bar w={60} h={9} /><Bar w={90} /><Bar w={75} /></span></Screen> },
  ],
  "split-screen": [
    { label: "one area", node: <Screen><Block style={{ width: "100%", height: 70 }} /></Screen> },
    { label: "two areas at once", node: <Screen style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}><Block style={{ width: "100%", height: 70 }} /><Block style={{ width: "100%", height: 70, background: "var(--wd-accent)" }} /></Screen> },
  ],
  "grid-layout": [
    { label: "placed by hand", node: <span className="wd-scatter">{[[4, 0], [70, 10], [22, 44], [100, 40], [58, 76]].map(([x, y]) => <Block key={`${x}-${y}`} style={{ left: x, top: y }} />)}</span> },
    { label: "on a grid", node: <span className="wd-grid" style={{ gap: 8 }}>{Array.from({ length: 6 }, (_, i) => <Block key={i} />)}</span> },
  ],
  "masonry-layout": [
    { label: "rows: gaps under short items", node: <span className="wd-rows">{MASONRY.map((h, i) => <Block key={i} style={{ height: h }} />)}</span> },
    { label: "masonry: items packed upward", node: <span className="wd-masonry">{MASONRY.map((h, i) => <Block key={i} style={{ height: h }} />)}</span> },
  ],
  "safe-area": [
    { label: "content under the notch", node: <Screen phone style={{ paddingTop: 4 }}><span className="wd-notch" /><b className="wd-title-sm">Inbox</b><Bar w={90} /><Bar w={80} /></Screen> },
    { label: "content inside the safe area", node: <Screen phone style={{ paddingTop: 26 }}><span className="wd-notch" /><b className="wd-title-sm">Inbox</b><Bar w={90} /><Bar w={80} /></Screen> },
  ],
  "above-the-fold": [
    { label: "the main action below the fold", node: <span className="wd-fold"><Bar w={60} h={9} /><Bar w={90} /><Bar w={80} /><Bar w={85} /><span className="wd-fold-line">fold</span><Button style={{ padding: "3px 8px" }}>Start free</Button></span> },
    { label: "the main action above the fold", node: <span className="wd-fold"><Bar w={60} h={9} /><Bar w={90} /><Button style={{ padding: "3px 8px", justifySelf: "start" }}>Start free</Button><Bar w={85} /><span className="wd-fold-line">fold</span><Bar w={70} /></span> },
  ],
  "hero-section": [
    { label: "the page starts with details", node: <Screen><Bar w={90} /><Bar w={80} /><Bar w={85} /><Bar w={70} /></Screen> },
    { label: "a hero section first", node: <Screen><span className="wd-hero"><b>Ship your app today</b><small>One line on what it does.</small><Button style={{ padding: "3px 8px" }}>Get started</Button></span><Bar w={80} /></Screen> },
  ],
  "max-width": [
    { label: "text runs the full width", node: <Screen><p className="wd-para wd-para-small" style={{ maxWidth: "none" }}>{PARAGRAPH}</p></Screen> },
    { label: "a max width keeps it narrow", node: <Screen><p className="wd-para wd-para-small" style={{ maxWidth: "24ch", margin: "0 auto" }}>{PARAGRAPH}</p></Screen> },
  ],
  "optical-center": [
    { label: "centered by measurement", node: <span className="wd-play"><span style={{ marginLeft: 0 }}>▶</span></span> },
    { label: "centered by eye", node: <span className="wd-play"><span style={{ marginLeft: 5 }}>▶</span></span> },
  ],
  "font-pairing": [
    { label: "one font for everything", node: <span className="wd-type"><b style={{ fontSize: 22, fontFamily: "var(--font-sans, system-ui)" }}>Field notes</b><span style={{ fontSize: 13 }}>Short essays on building things.</span></span> },
    { label: "a heading font and a body font", node: <span className="wd-type"><b style={{ fontSize: 24, fontFamily: "var(--es-serif)", fontWeight: 500 }}>Field notes</b><span style={{ fontSize: 13 }}>Short essays on building things.</span></span> },
  ],
  "x-height": [
    { label: "Newsreader: shorter lowercase", node: <p className="wd-display" style={{ fontSize: 46 }}>Hxe</p> },
    { label: "Inter: taller lowercase", node: <p className="wd-display" style={{ fontSize: 46, fontFamily: '"Inter Variable", system-ui' }}>Hxe</p> },
  ],
  "pastel-colors": [
    { label: "strong colors", node: <span className="wd-row wd-gap">{VIVID.map(c => <span key={c} className="wd-swatch" style={{ background: c }} />)}</span> },
    { label: "pastel colors", node: <span className="wd-row wd-gap">{PASTEL.map(c => <span key={c} className="wd-swatch" style={{ background: c }} />)}</span> },
  ],
  "flat-design": [
    { label: "shadows and shine", node: <span className="wd-chip wd-skeuo">Download</span> },
    { label: "flat", node: <span className="wd-chip" style={{ color: "oklch(0.2 0 0)", background: "var(--wd-accent)" }}>Download</span> },
  ],
  skeuomorphism: [
    { label: "flat", node: <span className="wd-chip" style={{ color: "oklch(0.2 0 0)", background: "var(--wd-accent)" }}>Download</span> },
    { label: "like a real raised button", node: <span className="wd-chip wd-skeuo">Download</span> },
  ],
  neumorphism: [
    { label: "a flat card", node: <span className="wd-neu" style={{ boxShadow: "none" }}>72°</span> },
    { label: "soft and raised from the background", node: <span className="wd-neu">72°</span> },
  ],
  glassmorphism: [
    { label: "a solid panel", node: <span className="wd-glass-stage"><span className="wd-orb" /><span className="wd-orb wd-orb-2" /><span className="wd-glass" style={{ background: "var(--es-fill)", backdropFilter: "none" }}>Now playing</span></span> },
    { label: "a frosted glass panel", node: <span className="wd-glass-stage"><span className="wd-orb" /><span className="wd-orb wd-orb-2" /><span className="wd-glass">Now playing</span></span> },
  ],
  wireframe: [
    { label: "wireframe: where things go", node: <Screen style={{ background: "transparent", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }}><span className="wd-x" /><Bar w={60} h={9} style={{ background: "transparent", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }} /><Bar w={90} style={{ background: "transparent", boxShadow: "inset 0 0 0 1px var(--wd-rule)" }} /></Screen> },
    { label: "a styled design of the same screen", node: <Screen><Block style={{ width: "100%", height: 40, background: "var(--wd-accent)" }} /><b className="wd-title-sm">Weekend in Hoi An</b><Bar w={90} /></Screen> },
  ],
  "infinite-scroll": [
    { label: "pages to click through", node: <span className="wd-list"><Bar w={90} /><Bar w={80} /><Bar w={85} /><span className="wd-pages"><b data-on>1</b><b>2</b><b>3</b><b>›</b></span></span> },
    { label: "more loads as you scroll", node: <span className="wd-list"><Bar w={90} /><Bar w={80} /><Bar w={85} /><span className="wd-list-more"><span className="wd-spinner" />Loading more…</span></span> },
  ],
  "pull-to-refresh": [
    { label: "the list", node: <Screen phone><Bar w={90} /><Bar w={80} /><Bar w={85} /><Bar w={70} /></Screen> },
    { label: "pulled down to refresh", node: <Screen phone><span className="wd-pull"><span className="wd-spinner" /></span><Bar w={90} /><Bar w={80} /><Bar w={85} /></Screen> },
  ],
}

export function WordDemo({ slug }: { slug: string }) {
  const demo = DEMOS[slug]
  if (!demo) return null
  return (
    <section aria-labelledby="wp-see">
      <h2 id="wp-see">See it</h2>
      <figure className="wd-pair">
        {demo.map(side => (
          <div key={side.label}>
            <div className="wd-stage">{side.node}</div>
            <figcaption>{side.label}</figcaption>
          </div>
        ))}
      </figure>
    </section>
  )
}
