# claude-skills

The Claude Code skills I actually use.

| Skill | What it does |
|---|---|
| [app-replica](app-replica/) | Reads and measures an installed Mac app, writes a spec, rebuilds its screens in your project. |
| [landing-replica](landing-replica/) | Measures a landing page from its URL, then rebuilds it in your project. |

## Install

Each skill is one folder. Copy the ones you want into `~/.claude/skills/`.

```sh
mkdir -p ~/.claude/skills
cp -R app-replica ~/.claude/skills/
cp -R landing-replica ~/.claude/skills/
```

Keep the folder names. Start a new Claude Code session. Claude loads a skill when your request matches its description. You can also call it by name, for example `/landing-replica`.

## What each needs

**app-replica**

- macOS, with zsh.
- Python 3.
- Xcode tools: `swift` and `xcrun assetutil`.
- The agent-desktop MCP server, which provides the `desktop_*` tools used to drive the app.

**landing-replica**

- A browser tool in Claude Code (Claude in Chrome or the built-in browser) with `javascript_tool` and `read_network_requests`.
- The skill starts the dev server with `preview_start`, from the built-in browser.

## Honest limits

These are personal working skills, translated from French. The English versions have not been run end to end.

**app-replica**

- macOS apps only. Server behaviour stays unknown.
- The feature map needs a `Localizable.strings` file in `en.lproj` or `Base.lproj`.
- The inventory also lists file names from the app's data folder on your machine. Read the output before you share it.
- Copy behaviour, not files. You are responsible for the rights of what you build.

**landing-replica**

- Sites behind a login or an anti-bot check may not be measurable.
- Cross-origin style sheets cannot be read. The script only counts them.
- `measure-landmarks.js` returns at most 90 rows. `check-overflow.js` lists at most 20 elements.
- Logos, brands, images and text from another site are not yours to publish.

## License

MIT. See [LICENSE](LICENSE).
