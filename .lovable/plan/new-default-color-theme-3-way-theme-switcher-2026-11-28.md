# New default color theme + 3-way theme switcher

Only colors change. All text, images, layout, pages, PDFs and animations stay exactly as they are.

## The three themes
1. **Classic (new default)**: deep charcoal-ink background (warm near-black, not blue or purple), champagne-gold accent, ivory text and soft stone-grey secondary text. Glass cards get thin gold borders with a soft warm glow. It looks like an editorial or luxury brand site, not an "AI purple" look.
2. **Purple Dark**: the current dark purple theme, unchanged.
3. **Purple Light**: the current light theme, unchanged.

## The switcher button
- The current sun/moon button in the navbar becomes a small theme menu with three choices, each with a color dot and a name.
- Your choice is remembered on your device. First-time visitors see Classic.
- It works the same in the mobile menu.

## Things that follow the theme
- Particle dots, the scroll progress bar, the preloader spinner, gradient headings, buttons, chips and the GitHub calendar colors all use the active accent, so nothing stays purple in the Classic theme.
- The browser tab theme color stays neutral.

## Technical details
- `src/styles.css`: `:root` becomes the Classic palette (e.g. background `oklch(0.17 0.008 70)`, accent gold `oklch(0.80 0.09 80)`, deep accent `oklch(0.62 0.09 70)`, foreground `oklch(0.95 0.012 85)`). The current dark values move to `.theme-purple`, and the current light values to `.theme-light`. The `--purple*` token names stay the same so no component markup changes; they now just mean "accent".
- `ThemeToggle.tsx` becomes a 3-option dropdown that sets a class on `<html>` and stores it in localStorage under `theme`. Old values "dark"/"light" map to purple/light.
- An inline script in the root head applies the saved class before the page paints, so there is no flash.
- `ParticlesBackground.tsx`: the hardcoded `#c770f0` is replaced by reading the computed `--purple` value, and it refreshes when the theme changes. The About GitHub calendar colors switch the same way.
- Verify with screenshots of each theme on Home, About and Projects.
