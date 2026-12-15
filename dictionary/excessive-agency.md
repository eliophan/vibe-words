---
term: Excessive agency
slug: excessive-agency
aliases: [over-permissioned agent, too much autonomy]
fields: [security, ai-agents]
topics: [agents, permissions]
level: intermediate
short_definition: A risk where an AI system has more tools, permissions or freedom than its job needs, so a wrong output can do real damage.
example_prompt: "Reduce excessive agency in this agent. Review the agent's tools. Remove any function it does not need for summarizing support tickets (no delete, no send). Give its database user read-only access to the tickets table, and require my approval before it can post a reply."
vague_phrases:
  - the agent can delete things it should not
  - give the bot only the access it needs
  - stop the AI from doing risky actions on its own
ai_mistake: An AI wires an agent to a full-access database account and a generic shell tool for convenience, so one hallucinated or injected command can delete or leak data.
related: [least-privilege, human-in-the-loop, tool-calling, agent-ai, tool-approval, permissions, indirect-prompt-injection]
confused_with:
  - slug: improper-output-handling
    difference: Excessive agency is about what the model is allowed to do; improper output handling is about trusting what the model produces before passing it on.
english_example: "The agent had excessive agency: a read-only task, but its API key could also delete records."
sources:
  - title: "OWASP GenAI: LLM06:2025 Excessive Agency"
    url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
    supports: "vulnerability that enables damaging actions in response to unexpected, ambiguous or manipulated LLM outputs; root causes: excessive functionality, excessive permissions, excessive autonomy; mitigations include minimizing extensions, minimal permissions, human approval for high-impact actions, and authorization in downstream systems"
status: reviewed
updated: 2026-12-16
---

## Explanation
You hire a house cleaner and give them the keys to the safe, your bank card and a power of attorney. Even if they are honest, a misunderstanding can cost a lot.
Excessive agency is giving an AI agent more reach than the task needs.

## Why it exists
A model can be wrong, can be tricked, or can simply misread a request. OWASP says damage follows when the system lets it act on such outputs, whatever caused the malfunction.
It names three root causes: too many functions (a tool that can also delete), too many permissions (a database login that can write when only read is needed) and too much autonomy (high-impact actions without approval).

## Where the name comes from
"Agency" is the ability to act on your own. "Excessive" means more than is needed. OWASP gives the name to this entry in its 2025 list; it does not describe the origin of the word choice.

## When prompting AI
List the tools the agent has and ask what each one is for. Remove any that are not needed, and give each remaining one the narrowest permission.
Ask for human approval on anything that deletes, sends, pays or posts, and for checks in the downstream system, not only in the prompt.
