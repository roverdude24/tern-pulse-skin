# PROJECT-STATE: PULSE skin for Tern

Updated 2026-12-08. Source of truth for this repo. Resume steps are in `HANDOFF.md`.

## Status

- Plugin `pulse-skin` 0.1.5, origin `github.com/roverdude24/tern-pulse-skin`, branch `main`. Code and release commit `9f75c54`; docs commit follows it.
- Three skins ship: Amber Phosphor, LCARS Deck, Neon Command. Toggle (AMBER / LCARS / NEON / OFF) sits in the bottom widget bar. User confirmed it works.
- Releases this session: 0.1.2 (`79e7dba`), 0.1.3 (`5b02989`), 0.1.4 (`2d89947`), 0.1.5 (`9f75c54`). Only git tag is `v0.1.0`; later releases are untagged.
  - 0.1.2: media blocks get no effect layer; NEON scanlines on the bars only.
  - 0.1.3: PDF (`.ed-ext`) and 3D model (`.ed-mdl`) blocks exempt too; toggle moved from the top bar to the bottom widget bar (stretching `#widgetbar` over the window blurred PDFs and web pages).
  - 0.1.4: AMBER assistant replies in "phosphor duo" colours; AMBER terminal ansi colours get real hues. User approved the look.
  - 0.1.5: reply pills (`[[Word]]`), LCARS and NEON reply colours. `omp/pills.test.ts` passes (2 tests, `bun test`).
- Pills depend on omp setting `extensionRenderers.assistantText = true` (default false). It is set on this Mac.
- Tested on Tern 0.9.45, omp 19.4.9.

## Locked decisions

- Never paint over native views (web blocks, PDF, 3D, pictures, animation). Effect layers skip media blocks.
- The toggle stays in the bottom widget bar. Tern has no top-bar slot for plugins.
- Reply colours are scoped to `[data-role^='omp.assistant'] > .sf-md`. Thinking and tool output keep the skin colours.
- Pills are made by an omp text renderer (`omp/pills.ts`, `registerAssistantTextRenderer`) that rewrites `[[Word]]` to a link `#pill-<tone>`; `skins.luau` styles the links as chips by `href`.
- Pill vocabulary follows pi-emphasis; tones: success, error, warning, danger, mode, owner, neutral.
- First start installs themes, fonts and `pills.ts` (`window.luau`). Pills render only in Tern's omp chat.
- AMBER reply colours: links cyan `#5CD6FF` dotted underline, inline code green `#A8E06A`, bold and headings cream `#FFE6B8`, bullets hot orange.
- LCARS reply colours: link `#99CCFF`, code `#CC99CC`, bold `#FFCC66`. NEON: link `#39E5FF`, code `#6BFFAA`, bold `#FFE27A`.
- Docs are English. Terms live in `GLOSSARY.md` (Skin, Effect layer, Media block, Assistant reply, Pill).
- This file and `HANDOFF.md` are committed on request, although `.gitignore` lists them (force-added).

## Open decisions

- Retake README screenshots in `docs/*.png`? They still show the old top-bar toggle. Needs the user's yes.
- Tag releases after `v0.1.0` (v0.1.1 to v0.1.5)? Not decided.

## Assets map

- `plugin.toml`: CURRENT. Plugin manifest, version 0.1.5, loads `window.luau` and `toggle.css`.
- `skins.luau`, `window.luau`, `toggle.css`: CURRENT. Skin CSS and tokens, window setup (installs themes, fonts, `pills.ts`; toggle and palette commands), widget-bar styling.
- `tern.d.luau`: CURRENT, gitignored. Generated Tern API reference (`tern plugin types .`).
- `themes/`: CURRENT. `dark-pulse-amber.json`, `dark-pulse-lcars.json`, `dark-pulse-neon.json`; copied to `~/.omp/agent/themes`.
- `fonts/`: CURRENT. IBM Plex, JetBrains Mono, Departure Mono and their OFL licenses; copied to `~/Library/Fonts`.
- `omp/`: CURRENT. `pills.ts` (omp extension, 74 lines) and `pills.test.ts`; `pills.ts` is copied to `~/.omp/agent/extensions`.
- `docs/`: STALE. `amber.png`, `lcars.png`, `neon.png` README screenshots; they show the old top-bar toggle.
- `README.md`, `CHANGELOG.md`, `GLOSSARY.md`, `LICENSE`: CURRENT. User docs, release notes, terms, MIT license.
- `.gitignore`, `.DS_Store`: housekeeping. `.DS_Store` is ignored scratch.

## Toolchain

- Tern 0.9.45 (`tern plugin link .` reloads on save; `tern restart` after new fonts). omp 19.4.9.
- Tests: `bun test omp/pills.test.ts`.
- Git: `origin` is SSH; push to `main`.
- No generation or spend in this project, so there is no spend ledger.

## Next steps

1. User restarts omp sessions so pills render, then checks `[[Done]]` in AMBER.
2. Look at pills live in LCARS and NEON (only AMBER seen so far, in an isolated window).
3. Decide on retaking README screenshots (skill `tern-skin-plugin`, "Clean screenshots").
4. Test the Rail layout and AMBER terminal colours (`ls -G`).
5. Test copying a selection that contains a pill.
