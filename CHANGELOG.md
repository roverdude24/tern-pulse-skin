# Changelog

## 0.1.6

- Lists a plugin opens (Roost's *Settle?* and *Find session*, the theme picker) get the skin's solid background. With the clear window material they were see-through glass, so the panel behind showed through.

## 0.1.5

- Status pills in omp replies: `[[Done]]`, `[[Failed: 2 tests]]`, `[[Needs you]]` and the rest of the pi-emphasis vocabulary draw as coloured chips with icons, in all three skins. Needs omp's Extension Reply Renderers setting on; the first start installs the extension.
- LCARS and NEON colour reply links, inline code, bold and headings too (LCARS: sky blue, lilac, gold; NEON: cyan, green, yellow).

## 0.1.4

- AMBER replies stand apart: in an omp agent's answers, links are cyan with a dotted underline, inline code is green, and bold and headings are cream; list bullets are hot orange. Thinking and tool output stay amber. This overrides Tern's Markdown colors setting while AMBER is on.
- AMBER's 16 terminal colours now have real hues (red, green, blue, magenta, cyan), so `ls`, `git diff` and omp in a plain terminal show distinct colours.

## 0.1.3

- PDFs and 3D models stay clean too: file blocks showing them get no frame, corner marks or scanlines.
- PDFs and web pages no longer turn into a blurred snapshot. The cause was the toggle: drawing it in the top bar meant stretching the widget bar over the whole window. The AMBER/LCARS/NEON/OFF toggle now sits in the bottom widget bar.

## 0.1.2

- Media stays clean: web blocks and file blocks showing a picture or animation get no frame, corner marks or scanlines painted over them (a web block under any overlay showed a blurred snapshot instead of the live page).
- NEON keeps its scanlines on the top and bottom bars only, so video and pictures played inside terminals (the video-block plugin, omp's inline media) show without stripes.
- Fix for Tern 0.9.45: the AMBER/LCARS/NEON/OFF toggle moved left so OFF no longer covers the new Files button.

## 0.1.1

- Fix for Tern 0.9.17+: the skin toggle works again. Tern now folds all plugin status segments into one "Plugin segments" button that opens a menu, so clicking AMBER/LCARS/NEON/OFF did nothing. The toggle is now four widget-bar widgets (`pulse-skin/amber`, `/lcars`, `/neon`, `/off`), added to the bar on first start and pinned into the top bar by the skin's CSS. The bottom bar's fill follows the new `#widgetbar`.

## 0.1.0

- Three skins, Amber Phosphor, LCARS Deck and Neon Command, each turned on by its `dark-pulse-*` theme: fonts, shapes, tabs, panel headers and decoration across Tern and every plugin.
- A skin toggle in the top bar (AMBER / LCARS / NEON / OFF) and matching palette commands. OFF returns to the last non-PULSE dark theme.
- The first start installs the themes into omp's themes folder and the fonts into `~/Library/Fonts`.
