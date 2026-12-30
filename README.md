# Badge Checker

A small design QA tool built to preview badge text for the Tapsi Super App. It helps check whether badge copy fits before it goes live.

- Enter Persian badge text to see a live preview and character count.
- Switch between two badge sizes and check the corresponding text limits and visual overflow.
- The prototype uses an RTL interface and Vazirmatn.

[The story behind Badge Checker and Image Validator, with a video on LinkedIn →](https://www.linkedin.com/posts/mahshidpourghanad_the-story-of-the-tools-i-developed-recently-activity-7392904026251530240-hHOv)

## Run locally

Open `index.html` in your browser, or serve this folder with a static web server. The UI is plain HTML, CSS and JavaScript. No server API is needed; Vazirmatn is bundled locally with its OFL license, so the preview works offline.

The included text limits are prototype configuration, not a guarantee of how every production interface will render.

## Latest update (2026-12-30)
Keeps text as badge sizes change, keeps guide line at the tile edge at every viewport, measures actual CSS pixel widths after font/layout changes, and reports overflow in pixels even if character count appears safe. The character count is advisory, uses grapheme clusters when Intl.Segmenter is supported. Existing prototype size config and tile dimensions are unchanged. This prototype does not claim production Tapsi equivalence.

[Download the standalone offline HTML](Badge-Checker.html).
