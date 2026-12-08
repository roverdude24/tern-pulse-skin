# HANDOFF: PULSE skin for Tern

Updated 2026-12-08. State and decisions are in `PROJECT-STATE.md`.

## Next action

Restart your omp sessions, then ask an agent to answer with `[[Done]]`. You should see a coloured pill with an icon in AMBER. If you see plain `[[Done]]`, check `omp config get extensionRenderers.assistantText` prints `true`, and that `~/.omp/agent/extensions/pills.ts` exists.

## Where things are

- Repo: `/Users/vinhlamphuoc/Developer/tern-pulse-skin`, remote `git@github.com:roverdude24/tern-pulse-skin.git`, branch `main`.
- Installed copies, written by `window.luau` on first start:
  - themes: `~/.omp/agent/themes/dark-pulse-*.json`
  - pill extension: `~/.omp/agent/extensions/pills.ts`
  - fonts: `~/Library/Fonts`
- Memory: Tolaria note `project/project-tern-pulse-skin.md` (status and locked decisions only).
- Skill for this plugin: `tern-skin-plugin` (managed; do not edit it from here).

## Rebuild and reopen

1. `cd /Users/vinhlamphuoc/Developer/tern-pulse-skin`
2. `tern plugin link .` reloads the plugin on every save.
3. `bun test omp/pills.test.ts` runs the pill tests (2 expected).
4. Release: bump `version` in `plugin.toml`, add a `CHANGELOG.md` entry, commit, push `main`. Copy a changed `omp/pills.ts` to `~/.omp/agent/extensions` if the plugin does not reinstall it.

## Reconnect

- No servers or MCP endpoints. Tolaria vault is `~/Tolaria`.
- omp setting `extensionRenderers.assistantText` must be `true` for pills.

## Open questions for you

- Retake the README screenshots in `docs/*.png`? They show the old top-bar toggle. Takes about 15 minutes with an isolated Tern window.
- Tag v0.1.1 to v0.1.5? Only `v0.1.0` exists.

## Untested

- Pills in LCARS and NEON (only AMBER was seen live).
- Rail layout.
- AMBER terminal colours in a plain shell (`ls -G`).
- Copying a selection with a pill may paste a link form (from reading omp code, not tried).
