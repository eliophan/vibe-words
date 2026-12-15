---
term: "PII"
slug: pii
aliases: ["personally identifiable information"]
fields: [security, backend-database, ai-data-analysis, vibe-coding]
topics: [privacy, compliance, data-protection]
level: beginner
short_definition: "Any stored or transmitted data that can identify a specific individual, such as full name, email, phone, or national ID."
example_prompt: "Redact all PII fields—email, phone number, and home address—in src/logger.ts before shipping server logs or sending prompts to external models."
vague_phrases:
  - "private customer details like email, phone, and address"
  - "sensitive user data that should not go into logs or AI prompts"
  - "personal user information covered by privacy rules"
ai_mistake: "An AI logs full request payloads or user database rows into plain application logs, analytics events, or third-party AI prompts without redaction."
related: [information-disclosure, sensitive-information-disclosure-llm, encryption, audit-log]
sources:
  - title: "Wikipedia: Personal data"
    url: "https://en.wikipedia.org/wiki/Personal_data"
    supports: "Information related to an identifiable person; widely called PII in the United States (NIST SP 800-122) while EU/UK regimes like GDPR use the broader term 'personal data', with definitions varying by jurisdiction."
updated: 2026-12-16
---

## Explanation
PII stands for personally identifiable information—any piece of data, alone or combined with other fields, that can trace back to a real person, such as full name, email address, phone number, street address, tax number, or device identifier. Think of personal mail sitting outside an envelope: even one exposed utility bill or ID badge lets strangers look up who lives there. Under European and UK law (GDPR), the closely related legal term "personal data" covers an even broader range of identifying records.

## Why it exists
Applications routinely collect user details for billing and login, and AI tools or debugging logs make it tempting to dump whole objects everywhere. Once personal data leaks into plaintext logs, third-party model prompts, staging databases, or analytics dashboards, teams cannot easily purge every copy or comply with deletion and privacy rules. Giving this class of data an explicit boundary lets engineers mask, encrypt, and minimize it early.

## Where the name comes from
PII is the initialism for personally identifiable information—standard US terminology (defined in guides such as NIST SP 800-122) for information linked to an identifiable person.

## When prompting AI
List the exact fields treated as PII in your schema, ask the AI to strip or mask them in structured logs, test fixtures, analytics events, and LLM prompts, and separate raw identifiers from operational telemetry (`user_id` instead of `email`).
