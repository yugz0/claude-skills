# App reproduction checklist

Tick an item only once it has really been checked. Otherwise write "not checked" and why.

## Reading
- [ ] `inventory-app.sh` run, result summarised in the spec (permissions, URL schemes, feature map, resources).
- [ ] Each value in the spec is labelled observed, inferred or unknown. Nothing unknown is presented as exact.
- [ ] No key, token or proprietary file copied. No call to their servers.
- [ ] Screenshots of the original are filed with their state (idle, hover, open, empty, error) and their window.

## Journey
- [ ] Each step of the original journey has its equivalent in yours, or a written gap with its reason.
- [ ] Permissions: each requested macOS permission has its explanation screen, its refused state and its way back (System Settings).
- [ ] Edge states: empty, loading, error, offline, usage limit, failed payment.
- [ ] First use leads to a visible result in under 2 minutes.

## Design
- [ ] Tokens live in one file. No screen repeats a raw value.
- [ ] Colours measured at pixel level (zero gap) for background, text, primary button and border, on each screen.
- [ ] Sizes in points: windows and key elements within 2 points.
- [ ] Fonts: the real font if the licence allows it (credited), otherwise a free alternative tuned to the same widths.
- [ ] Light and dark mode if the original has them.

## Behaviour
- [ ] Keyboard: Tab, Enter, Escape. Focus is visible.
- [ ] Reduced motion respected: content visible, animation off.
- [ ] Sounds and animations remade as your own, with the same triggers.
- [ ] Project self-tests extended and passing. Off-screen rendering reviewed.
- [ ] Nothing reads the Keychain or spends money during tests without the user's consent.

## Report
- [ ] Remaining gaps listed with their cause.
- [ ] Said in one line: drawn only or wired in, committed or not.
