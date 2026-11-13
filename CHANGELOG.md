# Changelog

## Unreleased

## 0.1.1

- Fix for Tern 0.9.17+: the skin toggle works again. Tern now folds all plugin status segments into one "Plugin segments" button that opens a menu, so clicking AMBER/LCARS/NEON/OFF did nothing. The toggle is now four widget-bar widgets (`pulse-skin/amber`, `/lcars`, `/neon`, `/off`), added to the bar on first start and pinned into the top bar by the skin's CSS. The bottom bar's fill follows the new `#widgetbar`.

## 0.1.0

- Three skins, Amber Phosphor, LCARS Deck and Neon Command, each turned on by its `dark-pulse-*` theme: fonts, shapes, tabs, panel headers and decoration across Tern and every plugin.
- A skin toggle in the top bar (AMBER / LCARS / NEON / OFF) and matching palette commands. OFF returns to the last non-PULSE dark theme.
- The first start installs the themes into omp's themes folder and the fonts into `~/Library/Fonts`.
