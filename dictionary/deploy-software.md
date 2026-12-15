---
term: "deploy"
slug: deploy-software
sense: "software delivery"
fields: [deploy-ops, vibe-coding, backend-database, frontend-ui]
topics: [deployments, release-management]
level: beginner
short_definition: "To put a version of software into a target environment so that it is available to run or use there."
example_prompt: "Deploy the API image tagged 2.4.1 to staging and confirm GET /healthz returns 200 from that version."
vague_phrases:
  - "put this build online"
  - "get the new version running there"
ai_mistake: "The AI uploads the image to the registry and reports success before the target starts running it."
related: [staging-deploy, environment-deploy, ci-cd]
sources:
  - title: "Wikipedia on software deployment"
    url: "https://en.wikipedia.org/wiki/Software_deployment"
    supports: "Deployment activities that make a system available for use."
status: reviewed
updated: 2026-12-15
---

## Explanation
A deployment makes a particular version available in an environment such as staging or production. It can include installing files, updating configuration, or starting processes. Think of setting up an exhibit so visitors can actually walk through it.

## Why it exists
A build is a set of files where it was made, such as a CI machine or an image registry. Users can reach it only after the target has those files, the right settings and resources, and running processes. Deployment is the step from built artifact to working software in a specific place.

## Where the name comes from
To deploy is to put something in position for use. In software, the position is the chosen operating environment. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the artifact version, target, and settings the target needs. Ask the AI to verify the running version and a user-facing path after the change.
