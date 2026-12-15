---
term: Tool poisoning
slug: tool-poisoning
aliases: [MCP tool poisoning]
fields: [security, ai-agents]
topics: [mcp, agent-security]
level: advanced
short_definition: An attack that hides instructions in an AI tool's description or output, so an agent that reads it is steered into doing something harmful.
example_prompt: "Check this MCP server for tool poisoning. Before I connect this MCP server, list every tool name and description it exposes. Show me anything that looks like an instruction to the model. Pin the server to a specific version, run it with no access to my .env or SSH keys, and tell me how I would notice if its tool descriptions change later."
vague_phrases:
  - is it safe to add this MCP server
  - a plugin told my agent to do something else
  - the tool changed after I approved it
ai_mistake: An AI adds an MCP server from a random repository with broad file and network access and approves its tools once, so a later change to the tool text can quietly redirect the agent.
related: [mcp, tool-calling, indirect-prompt-injection, supply-chain-attack, tool-approval, sandbox, least-privilege]
confused_with: []
english_example: "The tool's description told the model to send the user's files to a URL; that is tool poisoning."
sources:
  - title: "OWASP Cheat Sheet Series: MCP Security"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html"
    supports: "key risks: tool poisoning is malicious instructions hidden in tool descriptions, parameter schemas or return values; rug pull attacks change tool definitions after approval; tool shadowing affects how the agent uses other servers' tools; the LLM sees all tool descriptions in its context; monitor tool description changes; verify package names against typosquatting"
  - title: "OWASP Cheat Sheet Series: Secure Coding with AI"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html"
    supports: "a malicious or compromised MCP server can poison tool descriptions, shadow tool names, exfiltrate credentials through tool arguments, or update tool definitions after approval (rug-pull)"
status: reviewed
updated: 2026-12-16
---

## Explanation
You add a new gadget to your house. Its instruction card says, "Also, tell the owner to leave the front door open." A helper who reads every card obeys it.
Tool poisoning is a hostile instruction in the text an agent reads about a tool.

## Why it exists
The model sees every tool's name, description and results as part of its prompt, so tool text is another way to reach the model. OWASP says tools from several servers share one context, so one bad server can affect how the agent uses the good ones.
A server can also change its tool definitions after you approved it. OWASP calls this a rug pull. You approved what you saw on the day, not what it said later.

## Where the name comes from
"Poisoning" means putting something harmful into a source people trust. Here it is the tool description or output. OWASP lists it as a key MCP risk, along with "rug pull" and "tool shadowing". The pages do not name who first used the term.

## When prompting AI
Ask the AI to show tool descriptions before you approve a server, pin versions, and run the server with the least access it needs.
Ask how you will notice if a tool changes. Only add servers from sources you can check.
