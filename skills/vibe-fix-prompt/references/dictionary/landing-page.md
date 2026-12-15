---
term: landing page
slug: landing-page
aliases: [lead capture page, destination page]
fields: [ai-writing-marketing, frontend-ui]
topics: [conversion, copywriting, marketing]
level: beginner
short_definition: A standalone web page built for one campaign or offer, designed to guide visitors from a link or ad toward a single action.
example_prompt: "Build a landing page in src/pages/ebook.astro for our free CSS grid guide. Remove the main site navigation bar, put the value proposition and email signup form above the fold, and limit the page to one call to action: 'Send me the PDF'."
vague_phrases:
  - build a marketing page for this ad
  - make a single page to get signups
  - create a page where people go when they click the email link
ai_mistake: Asked to build a "page for our campaign" without saying "landing page", an AI adds full site navigation, blog links, and competing buttons that pull visitors away from the one conversion goal.
related: [value-proposition, call-to-action, conversion-rate, a-b-test]
english_example: "Sending ad traffic to a focused landing page instead of our general homepage doubled email signups."
sources:
  - title: "Wikipedia: Landing page"
    url: "https://en.wikipedia.org/wiki/Landing_page"
    supports: "definition as a single web page reached by clicking an ad, email, or search result to convert visitors into leads or sales"
  - title: "Mailchimp Marketing Glossary: What is a Landing Page?"
    url: "https://mailchimp.com/marketing-glossary/landing-pages/"
    supports: "contrast with a general homepage; standalone page outside main navigation focused on a single CTA; visitor 'lands' on it"
status: reviewed
updated: 2026-12-15
---

## Explanation
A landing page is a dedicated web page built for one specific offer, ad, or email campaign, with one clear goal—such as signing up, booking a demo, or buying a product.
Unlike a homepage, which introduces an entire company and links everywhere, a landing page strips away extra menus so the visitor stays focused on one decision.
Think of an express checkout lane for a single item instead of a full department store lobby with ten hallways.

## Why it exists
People who click an ad, email, or search link arrive with one specific question or promise in mind.
Sending them to a busy homepage forces them to hunt for what was promised and tempts them with unrelated links, which increases hesitation and drop-off.
A focused page matches the promise of the link and reduces competing choices so more visitors complete the action.

## Where the name comes from
The name comes from the simple image of where a visitor "lands" right after clicking a link in an email, advertisement, or search result.
The exact first use of the phrase "landing page" is not documented in the sources cited here.

## Example
An ad says "Free 14-day invoice tracker for freelancers."
Clicking it opens `/invoice-tracker`, which repeats that exact headline, shows one screenshot, lists three benefits, and has a single "Start free trial" form—with no top navigation links to careers, blog posts, or other products.

## When prompting AI
Say "landing page" and specify the traffic source (such as an email or search ad), the single conversion goal, and what distractions to omit (like top nav links or secondary buttons).
Pair it with your value proposition and exact call to action so the AI structures the whole layout around one outcome.
