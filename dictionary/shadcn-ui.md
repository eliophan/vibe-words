---
term: "shadcn/ui"
slug: shadcn-ui
aliases: ["shadcn"]
fields: ["frontend-ui", "vibe-coding"]
topics: ["components", "design-systems", "tailwind"]
level: beginner
short_definition: "An open-source collection of accessible UI components whose source code you copy directly into your project instead of installing as a locked package."
example_prompt: "Use shadcn/ui Dialog and Input components in src/components/InviteModal.tsx so the modal traps focus, closes on Escape, and matches our existing Tailwind theme tokens."
vague_phrases:
  - "the copy-paste Tailwind React component kit"
  - "add reusable accessible UI primitives into components/ui"
  - "use the Tailwind component collection we own in our repo"
ai_mistake: "An AI installs a heavy third-party UI package or writes an inaccessible custom modal from scratch instead of using or adding the project's shadcn/ui components."
related: ["tailwind-css", "variants-figma", "theme"]
sources:
  - title: "shadcn/ui Documentation: Introduction"
    url: "https://ui.shadcn.com/docs"
    supports: "describes shadcn/ui as open-source, open-code accessible components and a code distribution platform rather than a traditional npm component library, and credits it as built by shadcn"
status: reviewed
updated: 2026-12-15
---

## Explanation
shadcn/ui is a collection of accessible UI components—such as dialogs, tabs, buttons, and forms—that you add directly into your own codebase as source files rather than importing from a closed npm package. Because the component code lives in your repo, you can read and edit every line to match your design system. Think of it like receiving tested woodworking blueprints and cut boards instead of buying a glued-shut cabinet you cannot modify.

## Why it exists
Traditional UI libraries are fast to install, but customizing them often forces awkward style overrides and wrapper hacks when your design diverges from the library's defaults. Owning the component source code removes that abstraction wall while keeping accessibility and keyboard behavior intact.

## Where the name comes from
The name combines the handle of its creator, "shadcn", with "/ui" for user interface. The official site credits the project as "Built by shadcn". The cited page does not explain the handle itself.

## When prompting AI
Tell the AI which shadcn/ui components are already installed in `components/ui/` and ask it to compose them instead of inventing raw `<div>` widgets. Mention the CLI command (`npx shadcn@latest add ...`) if it needs a component not yet in the project.
