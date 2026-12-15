// The vibe-words mark: an italic serif "w" on an amber highlighter stroke, like a headword on a word page.
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" className="logo-ink" />
      <rect x="6" y="15.5" width="20" height="8.5" rx="1" className="logo-mark" />
      <text x="16" y="23" textAnchor="middle" className="logo-w">w</text>
    </svg>
  )
}
