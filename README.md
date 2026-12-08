# PULSE skin for Tern

![Neon skin](docs/neon.png)

Three full skins for [Tern](https://docs.stencil.so/tern/): **Amber Phosphor**, **LCARS Deck** and **Neon Command**. Each one restyles the whole window, not just its colours: fonts, square or pill shapes, tab style, labelled panel headers, scanlines, corner marks, and the LCARS colour band and header caps.

The skin restyles Tern's shared tokens and surface kit, not any one plugin. Every plugin that draws with Tern's canvas and blocks (Roost, Overseer, Agent Scheduler, …) follows it.

| Amber Phosphor | LCARS Deck |
|---|---|
| ![Amber skin](docs/amber.png) | ![LCARS skin](docs/lcars.png) |

## Install

```sh
tern plugin install github.com/roverdude24/tern-pulse-skin
```

On its first start the plugin copies its three themes into omp's themes folder (`~/.omp/agent/themes`, or Tern's `omp_dir`) and its fonts into `~/Library/Fonts`. When it adds fonts it says so: run `tern restart` once so Tern picks them up.

## Use

- **Toggle:** click **AMBER**, **LCARS**, **NEON** or **OFF** in the bottom widget bar. The lit one is the current skin.
- **Palette:** ⌘K, then `PULSE skin: Amber`, `LCARS`, `Neon` or `Off`.
- **Theme picker:** choosing `dark-pulse-amber`, `dark-pulse-lcars` or `dark-pulse-neon` turns the matching skin on. Any other theme turns it off within 1.5 s.

OFF goes back to the last non-PULSE dark theme you used. Keep Tern's Appearance on **Dark**: the skin follows the dark theme.

**Replies:** each skin colours omp's answers apart from its body text: links, inline code, bold and headings. An agent writing `[[Done]]`, `[[Failed: 2 tests]]` or `[[Needs you]]` gets a coloured status pill with an icon (the [pi-emphasis](https://github.com/johnlindquist/pi-emphasis) vocabulary). The first start installs the pill extension into omp's extensions folder; turn on omp's **Extension Reply Renderers** setting once (`omp config set extensionRenderers.assistantText true`) and restart omp sessions.

## Limits

- The toggle is four widget-bar widgets (`pulse-skin/amber`, `/lcars`, `/neon`, `/off`, added on first start; needs Tern 0.9.17 or later). They stay in the bottom bar: Tern gives plugins no top-bar slot, and drawing them up there meant covering the whole window, which blurred PDFs and web pages. With the widget bar turned off or the widgets removed (palette › Edit widgets…) they are hidden (the palette commands still work).
- Media is never decorated: web blocks and file blocks showing a picture, animation, PDF or 3D model get no frame, corner marks or scanlines, and no skin paints scanlines over terminal panes, where video and pictures can play.
- Pills are drawn only in Tern's omp chat. omp in a plain terminal shows `[[Done]]` as written, and copying a selection that holds a pill may copy it as a link.
- Tern's renderer has no `text-shadow`, so the design's text glow is left out.
- Colours a plugin hard-codes, such as Roost's folder badges, stay as they are.

## Develop

`tern plugin link .` reloads on every save. The skins live in `skins.luau`. Their `--pk-*` tokens come from the PULSE app design's `tokens.json`. `tern plugin types .` writes the API reference `tern.d.luau`.

## License

MIT, see `LICENSE`. Bundled fonts keep their own licenses in `fonts/`: IBM Plex, JetBrains Mono and Departure Mono, all under the SIL Open Font License 1.1.
