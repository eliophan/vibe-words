import { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PromptExample({ value, label }: { value: string; label: string }) {
  const code = useRef<HTMLElement>(null)
  const [result, setResult] = useState<"copied" | "selected">()

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setResult("copied")
    } catch {
      if (!code.current) return
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(code.current)
      selection?.removeAllRanges()
      selection?.addRange(range)
      setResult("selected")
    }
  }

  return (
    <div className="prompt-example">
      <pre><code ref={code}>{value}</code></pre>
      <Button variant="ghost" size="icon-sm" className="copy-button" aria-label={`Copy example for ${label}`}
        title={result === "copied" ? "Copied" : "Copy example"} onClick={copy}>
        {result === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
      <span className="sr-only" role="status">{result === "copied" ? "Copied." : result === "selected" ? "Example selected for manual copying." : ""}</span>
    </div>
  )
}
