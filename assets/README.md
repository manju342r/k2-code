# Brand icons

The three Icon Composer projects are the source of truth for iOS, Linux, Windows, and web application icons:

- `dev/app-icon.icon`
- `nightly/app-icon.icon`
- `prod/app-icon.icon`

Each project uses `text.svg` for the K2 mark and `background.svg` when the background is a vector layer. Additional layers use semantic names that describe their role and placement.

Run `vp run icons:export` from the repository root to regenerate the tracked iOS, Linux, Windows, and web assets. The development web exports are also copied to `apps/web/public` for the browser favicon, web app manifest icons, and splash screen. Run `vp run icons:check` to verify that the generated assets and public copies match their sources without changing files.

Exporting requires Icon Composer 2 or newer on macOS. The script selects the newest compatible exporter from Xcode or a standalone Icon Composer installation and pins design generation 26. Set `ICON_COMPOSER_TOOL` to the full path of `Icon Composer.app/Contents/Executables/ictool` to override automatic discovery.

## macOS exports

The macOS icons are rendered directly from `assets/icon.svg`, the grey K2 repository mark, by `vp run icons:export`. Each PNG is 1024×1024 with an 824×824 icon body inset 100 pixels on a transparent canvas. `vp run icons:check` verifies these outputs alongside the other platforms. No manual Icon Composer export is needed for macOS.

## Android launcher artwork

Android masks the central 72dp of a 108dp adaptive canvas, so the Icon Composer exports cannot be
used directly: their rounded-square silhouette gets framed again and the wordmark is cropped. The
Android artwork is instead rendered from the same Icon Composer SVG sources by
`vp run icons:export:android`:

- `apps/mobile/assets/android-icon-foreground.png` and `android-icon-mark.png`: the shared
  transparent wordmark, sized to stay inside the safe zone for both the adaptive foreground and
  Android's monochrome themed icon
- `apps/mobile/assets/android-icon-background-dev.png` and `-nightly.png`: full-bleed variant
  artwork (blueprint grid and annotations; night sky and clouds). Production uses a solid color.

Rerun the export after changing a layer SVG.
