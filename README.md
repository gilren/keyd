# keyd

**QMK Keyboard Layout Visualizer for Mobile**

A mobile web app that renders static visual representations of QMK keyboard configurations from YAML files, similar to [keymap-drawer](https://github.com/caksoylar/keymap-drawer) but as an HTML visualization instead of an SVG.

## Current Limitations

- **Static visualization only** - No user interaction or keyboard input
- **Hardcoded config source** - Currently only compatible with a Corne V4.1 (LAYOUT_split_3x6_3_ex2)  - [gilren/qmk-config](https://github.com/gilren/qmk-config/blob/main/corne_keymap.yaml)
- **Fixed icon mapping** - MDI icons are hard-coded, not dynamic or configurable

## Tech Stack

- **Framework**: Nuxt.js 4.x
- **UI Library**: Vue 3.5.30 + Vue Router 5
- **Mobile**: Capacitor 8.x (Android)
- **Language**: TypeScript
- **Parsing**: js-yaml
- **Icons**: @jamescoyle/vue-icon + @mdi/

## Build Process

```bash
bunx nuxt generate
bunx cap sync
bunx cap open android
```
