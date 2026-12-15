---
term: "form"
slug: form
sense: "UI input"
aliases: ["HTML form", "web form"]
fields: ["frontend-ui", "backend-database"]
topics: ["html", "input", "validation"]
level: beginner
short_definition: "An interactive section of a page containing inputs and controls for collecting and submitting user data."
example_prompt: "Build a signup form in src/components/SignupForm.tsx using a semantic <form> element with linked <label> tags, inline validation errors, and a disabled submit state while saving."
vague_phrases:
  - "the box with text inputs and a submit button"
  - "a screen where users type their details and send them"
  - "collect user input fields on the page"
ai_mistake: "An AI wires inputs and a button with onClick handlers inside a plain <div> instead of a <form>, breaking Enter-key submission, browser autofill, and native validation."
related: ["focus-state", "never-trust-client-input", "sanitization"]
sources:
  - title: "MDN: <form> HTML form element"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form"
    supports: "defines the HTML <form> element as a document section containing interactive controls for submitting information"
status: reviewed
updated: 2026-12-15
---

## Explanation
A form is a structured group of inputs—such as text fields, checkboxes, selects, and a submit button—that collects information from a user and sends it to the app or server. Think of a paper application slip with labeled blanks and a signature line at the bottom. Using a real HTML `<form>` element gives you Enter-key submission, keyboard navigation, and browser autofill out of the box.

## Why it exists
Users need a predictable, structured way to hand data to a system—whether signing in, filtering results, or checking out. Without semantic form structure, validation states, error messages, and keyboard submission break in subtle ways that frustrate users and assistive tools.

## Where the name comes from
The name matches the everyday paper form: a sheet with labeled blanks to fill in and hand over. MDN documents the HTML `<form>` element, but the cited page does not document how the word entered web use.

## When prompting AI
Ask for a semantic `<form>` with explicit `<label>` elements, exact field names and validation rules, and clear states for loading, inline field errors, and server errors. Remind the AI to validate the submitted data again on the server.
