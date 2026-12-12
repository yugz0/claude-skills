# Final validation checklist

Tick an item only once it has really been checked. An item that cannot be checked is written "not checked" with the reason.

## 1. Viewports (1440, 1024, 768, 390)
For each one: resize, reload, go through the whole page.
- [ ] Layout matches the original section by section (`measure-landmarks.js` readings compared: positions and sizes within 2 px, sections within 4 px).
- [ ] No cut, overlapping or unreadable text.
- [ ] Images and visuals keep the right ratio, with no distortion.
- [ ] Mobile or tablet menu is right at the breakpoint where the original switches (also check just before and just after that breakpoint).

## 2. Overflow
- [ ] `check-overflow.js` at each viewport: `hasHorizontalScroll: false` and `offenderCount: 0`, or each case explained (for example a marquee clipped on purpose by a parent with overflow hidden).
- [ ] No horizontal scrolling by touch at 390.

## 3. Interactive states
Test every interactive element, not a sample.
- [ ] Hover: links, buttons, cards, logos, nav items. Before and after values compared with the original.
- [ ] Keyboard focus: Tab goes through everything in a logical order. `:focus-visible` shows, in the same style as the original (or a clear ring if the original has none).
- [ ] Active: pressed state of buttons.
- [ ] Disabled, error and success states of forms if the original has them.
- [ ] Tap targets of at least 44 px on mobile.

## 4. Animations and transitions
- [ ] Scroll entrance animations: trigger, duration, curve, delay and stagger match the spec.
- [ ] Header on scroll (sticky, background change, hiding) matches.
- [ ] Menus, accordions, carousels, marquees: movement present and smooth.
- [ ] `prefers-reduced-motion`: content visible, motion reduced or off.
- [ ] Only `transform` and `opacity` are animated where possible, with no layout jump during the animation.

## 5. Code quality
- [ ] Browser console with no error or warning (`read_console_messages`), including on reload and during interactions.
- [ ] No failed network request (fonts, images).
- [ ] Project build and lint pass. No new TypeScript warning.
- [ ] Dead code removed: unused components, tokens, files and images (`grep` each name).
- [ ] No repeated arbitrary value: colours, sizes and spacing come from the tokens.
- [ ] Nothing existing changed by mistake: `git status` and `git diff --stat` show only the expected files.

## 6. Report
- [ ] List of components created.
- [ ] Remaining gaps quantified and explained (substitute font, replaced proprietary asset, ESTIMATED values).
- [ ] Git state said in one line, and a memory note written if the project is long-lived.
