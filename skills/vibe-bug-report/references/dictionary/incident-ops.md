---
term: "incident"
slug: incident-ops
sense: "software operations"
fields: [deploy-ops, security, backend-database, testing-debugging]
topics: [incident-response, reliability]
level: beginner
short_definition: "An unplanned event that harms or threatens normal service and calls for a coordinated response."
example_prompt: "Draft an incident update for checkout failures that began at 14:05 UTC, with verified impact, current mitigation, and the next update time."
vague_phrases:
  - "we have a live outage"
  - "pull people together to handle a service failure"
ai_mistake: "The AI starts writing root-cause speculation while the team still needs an impact summary and a mitigation owner."
related: [postmortem-ops, slo]
sources:
  - title: "Google SRE Workbook on incident response"
    url: "https://sre.google/workbook/incident-response/"
    supports: "Coordination and procedures for restoring service"
  - title: "Google SRE on postmortem culture"
    url: "https://sre.google/sre-book/postmortem-culture/"
    supports: "Impact and resolution of operational incidents."
status: reviewed
updated: 2026-12-15
---

## Explanation
During an incident, responders establish impact, coordinate actions, and work to limit harm or restore service. It is like handling a burst pipe in an apartment building. Someone has to stop the water while others find out who is affected and keep them informed.

## Why it exists
An unexpected failure can span several services and teams. Under time pressure, people can duplicate work, issue conflicting changes, or lose track of customer impact. Treating the event as an incident gives coordination and communication an explicit place in the response.

## Where the name comes from
An incident is an event that has occurred. In operations the term refers to a disruptive or threatening event serious enough to trigger a response. The cited documentation does not give a naming history for this usage.

## When prompting AI
Give the AI the current status, time zone, and verified symptoms. Ask for clear ownership, known impact, decisions so far, and the next update time.
