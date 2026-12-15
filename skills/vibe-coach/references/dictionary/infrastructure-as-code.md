---
term: "infrastructure as code"
slug: infrastructure-as-code
aliases: ["IaC"]
fields: [deploy-ops, backend-database, security, vibe-coding]
topics: [automation, infrastructure]
level: intermediate
short_definition: "Managing infrastructure through versioned, machine-readable definitions that tools use to create or update resources."
example_prompt: "Write infrastructure as code in infra/staging for a private database and show the Terraform plan for review."
vague_phrases:
  - "put the cloud setup in Git"
  - "make the server setup repeatable"
ai_mistake: "The AI gives console steps that create an environment nobody can reproduce from the repository."
related: [environment-deploy, docker-container]
sources:
  - title: "HashiCorp on Terraform"
    url: "https://developer.hashicorp.com/terraform/intro"
    supports: "Versioned configuration and a consistent workflow for provisioning infrastructure."
status: reviewed
updated: 2026-12-15
---

## Explanation
Infrastructure as code expresses resources and settings in files a tool can apply. It is like keeping a building plan that a crew can use to build the same layout again. Teams can review changes to the files before they update the resources.

## Why it exists
Manual steps live in the memory of the person who performed them or in screenshots of a moment in time. Repeating those steps later can produce a different result. Versioned definitions make intended infrastructure visible and easier to reproduce.

## Where the name comes from
Infrastructure means the resources the software relies on, such as networks or databases. As code means representing them in files that tools can use and teams can version. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the environment, resource boundaries, and tool your project uses. Ask for a plan that shows which resources would be created, updated, or removed.
