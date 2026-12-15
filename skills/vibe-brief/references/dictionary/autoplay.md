---
term: "auto-play"
slug: autoplay
aliases: ["autoplay", "auto play", "autoplaying media"]
fields: ["frontend-ui"]
topics: ["media", "user-control"]
level: beginner
short_definition: "Starting audio or video automatically when a page loads, without the user pressing play."
example_prompt: "Autoplay the hero background video in Hero.tsx only if it is muted, has the muted and playsinline attributes, and the user has not enabled reduced motion. Add a visible pause button."
vague_phrases:
  - "start the video by itself"
  - "play the sound when the page opens"
ai_mistake: "An AI may add the autoplay attribute to a video with sound, which many browsers block, so nothing plays and no error is shown."
related: ["push-notification", "interruptible-animation", "high-contrast"]
sources:
  - title: "MDN: Autoplay guide for media and Web Audio APIs"
    url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay"
    supports: "Autoplaying audio on page load can be an unwelcome surprise, should be used carefully, and browsers often provide autoplay blocking; blocking is not applied to media without an audio track or with a muted audio track."
status: reviewed
updated: 2026-12-15
---

## Explanation
A TV that turns on with the volume up when you enter the room is autoplay. On the web, a page starts a video or sound the moment it loads. You did not ask for it.

## Why it exists
Authors want the media to start so people notice it. But MDN says sound that starts on page load can be an unwelcome surprise. Browsers therefore often block autoplay, while allowing media without an audio track or with its audio muted. The rule shifts power to the user.

## Where the name comes from
"Auto" means by itself, and "play" is starting media. The HTML `autoplay` attribute uses this name. The MDN page documents the feature, not who first used the word.

## When prompting AI
Say whether it is muted, whether it loops, and how users stop it. Ask the AI to handle the case where the browser blocks it, for example by showing a play button.
