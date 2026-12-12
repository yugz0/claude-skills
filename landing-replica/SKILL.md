---
name: landing-replica
description: "Rebuild an existing landing page from a URL with high visual fidelity. Measures the original instead of judging it by eye, then builds it in the current project without breaking what exists. Covers header, hero, sections, cards, forms, footer, animations, hover, focus, active and responsive layouts (1440, 1024, 768, 390). Use when the user asks to reproduce, clone, copy, replicate, recreate or pixel-match a landing page or marketing site from a URL, or wants the same page as a given site, even without the words skill or clone."
---

# Landing replica

Goal: from a URL, produce a page that renders like the original at 1440, 1024, 768 and 390 px, with clean and maintainable code, built into the existing project.

The usual trap is to look at a screenshot and rebuild "roughly". The result looks alike from far away and gives itself away up close: wrong spacing, wrong line heights, animations replaced by static blocks. This skill replaces visual impression with measured values. Anything that could not be measured is written `ESTIMATED` in the spec, never presented as exact.

The scripts are in the `scripts/` folder of this skill (the folder that holds this file). They are JavaScript snippets to pass as they are to the browser's `javascript_tool`. Each one ends with an expression that returns an object.

## Working rules (and why they exist)

- Use the session's browser only (Claude in Chrome or the built-in browser). No `screencapture` and no screen control without the user's consent. No headless Chrome or Playwright in parallel or in a loop: it overloads the machine. Use one test tab at a time, in the background, and close it afterwards.
- Work in sequence: one viewport after another, one section after another. Never sweep in bulk.
- Check before overwriting. Before any Write in an existing project, check that no file or component with the same name exists (`ls`, `grep`). If Write answers "updated" instead of "created", stop and restore.
- Claim nothing you did not measure. "Identical" means the comparison script shows gaps below tolerance, not that it "looks fine".
- If the original is out of reach (login, anti-bot, 403), say so. Ask for the DOM, an export or another source. Do not invent.

## Step 0: scope (one question, only if needed)

Work out from the message and the current folder:

1. The URL to reproduce.
2. The target project. Read `package.json`, the router and the global style files. If the folder is empty or temporary, create a new project (default: Next.js App Router with Tailwind v4). Otherwise add to the existing one.
3. The location. By default a new route or isolated folder (`/replica/<site>` or a `Landing<Site>` component), without editing existing pages. If it is truly ambiguous, ask one grouped question before starting.
4. Quick legitimacy check: take a minute to read `robots.txt` and the terms of use. A rebuild for local practice is fine. Before any public deployment, tell the user that the original's logos, brands, illustrations and text cannot be reused as they are.

## Step 1: observe and measure the original

Open the URL in the browser. For each viewport (1440, 1024, 768, 390), resize then reload, because some sites pick the layout at load time.

1. Go through the whole page from top to bottom, section by section, capturing each one. Note the order and height of the sections.
2. Run `scripts/extract-styles.js` at 1440. It reads the fonts actually used (family, size, weight, line height, letter spacing), text and background colours, radii, shadows, transitions, animations, `:root` CSS variables, loaded fonts, media query breakpoints, keyframes and the geometry of each section (padding, gap, max width). Run it again at 390 for the values that change.

   Read the results with three traps in mind:
   - a `border-radius` of `1.67772e+07px` means a pill. Write it as `9999px`.
   - colours in `lab()` or `oklab()` are kept as they are (the browser supports them) or converted, without rounding by eye.
   - if `viewport.width` is 0, the browser pane is hidden and every measurement is wrong. Show it and run again.
3. Run `scripts/measure-landmarks.js` at each viewport and keep the result. It is the numeric reference for the final comparison.
4. List the resources with `read_network_requests`: fonts, images, SVG, videos, Lottie, canvas or WebGL. Look for animation libraries too (GSAP, Framer Motion, Lenis). This tells you what can be reused, what must be recreated and what drives the animation (scroll, intersection, hover).
5. Record each interaction by really triggering it: hover (buttons, cards, links, logos), keyboard focus (Tab), active (mouse held down), mobile menu, accordions, carousels, marquees, header changes on scroll (sticky, transparent to opaque, hiding), scroll entrance animations, form fields (focus, error, success), tooltips. For a hover state, read the computed styles before and after. Note the difference, including duration and curve.
6. Describe animations by animated property, duration, curve, delay, trigger and stagger. Do not replace them with static blocks. If the site moves, the copy moves.

Write everything in `replica-spec.md` at the project root (or in the route folder): section inventory, tokens, interactions, breakpoints, resources and an `ESTIMATED` list for everything that could not be measured. This file is the source of truth for what follows. Keep it short.

## Step 2: tokens before components

Centralise these before writing any section: colours, type scale, spacing, radii, shadows, motion durations and curves, max widths, breakpoints. In Tailwind v4 this is the `@theme` block. Otherwise use CSS variables in one file. Components use the tokens. They do not repeat arbitrary values (`mt-[37px]` repeated three times is a missing token). Round a measured value to the scale when the gap is under 1 px. Otherwise keep the measured value and name it.

Fonts: use the real font only if the user has a legitimate local copy. Otherwise take the closest free alternative (Google Fonts, Fontsource). Adjust size, line height and letter spacing to get the same text widths. Note it in the gaps.

## Step 3: split, then build

1. Split into reusable components before coding: primitives (Button, Link, Container, Section, Heading, Card, Badge, Input), blocks (Header, MobileMenu, Hero, FeatureGrid, Logos, Testimonials, Pricing, Faq, CtaBand, Footer) and a few motion hooks (scroll reveal, header on scroll).
2. Build from top to bottom, one section at a time. Check each section against the original before moving on. Fixing early costs less than redoing at the end.
3. Mobile first: write 390, then go up. Do not assume that mobile is the desktop stacked. Measure it.
4. Proprietary images and illustrations: create an original equivalent that looks close (SVG, gradients, CSS composition) instead of copying. Icons in SVG, no emoji.
5. Real interactions: hover, focus-visible and active states on every interactive element, keyboard navigation, `prefers-reduced-motion` respected (animation off, content visible). Motion: reuse the original's durations and curves. Fidelity wins here over your own motion preferences.
6. Integration: prefix or isolate CSS classes so nothing gets overwritten. Do not touch existing routes and styles. Keep imports consistent with the project. With Tailwind v4, if custom CSS disappears from the bundle without an error, move it to a separate file or put it in `@layer`.
7. Start the dev server with `preview_start` (never `open`). Refresh rather than restart.

## Step 4: comparison loop

After each section, then in a global pass at each viewport:

1. Run `scripts/measure-landmarks.js` on the copy. Compare with the readings of the original: positions, widths and heights of titles, buttons, images and dividers.
2. Tolerance: 2 px on positions and sizes, exact colours, section heights within 4 px. Beyond that, fix the root cause (wrong token, line height, collapsing margin) instead of pushing a compensating `margin-top`.
3. Compare the two tabs side by side for what numbers do not show: font rendering, shadows, blurs, gradients, image edges.
4. Repeat until only documented gaps remain.

## Step 5: final validation

Follow `references/checklist.md` in full (viewports, overflow, hover, focus, active, animations, console, dead code, build). Items that cannot be checked are reported, never ticked by default.

## Step 6: report

Give a short summary without needless jargon:

- Components created (one line each) and where they live.
- Centralised tokens and the file that holds them.
- What was checked, with the measured gaps (for example "hero at 390: +3 px in height").
- Remaining gaps and their cause (substitute font, replaced proprietary asset, ESTIMATED animation).
- One line saying "drawn only" or wired into the real project, and whether nothing is committed.

When the work is done and the project is long-lived, write a memory note (files touched, git state, gaps) and offer to commit before closing.
