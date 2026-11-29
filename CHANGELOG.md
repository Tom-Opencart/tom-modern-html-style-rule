# Changelog

Notable changes to the design system, written for people who link `tom-modern.css`
in their own pages. Everything in 2.1.0 lives in that one file: pages that load it
pick the fixes up as they are, with no markup changes. Earlier history is untagged;
`v2.1.0` is the first release.

## [2.1.0] — 2026-11-29

### Fonts — dead links replaced

- The two `cdn.jsdelivr.net/npm/geist@1.3.1/dist/fonts/...` URLs in the file header
  returned 404, so every page silently rendered in fallback system fonts. The header
  now gives one Google Fonts request that serves both families:

  ```html
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&amp;family=Geist+Mono:wght@100..900&amp;display=swap">
  ```

- `--tm-font-sans` is now `'Geist', 'Geist Sans', system-ui, -apple-system, sans-serif`.
  Google publishes the family as `Geist`, so the old first choice `'Geist Sans'` never
  matched even when a font did load. `--tm-font-mono` is unchanged.
- If you copied the jsDelivr `<link>`s into your own pages, swap them for the one above.
  Nothing breaks without it — the page just stays on system fonts.

### Fixed — header CTA was dark on dark

- `.site-nav a` (specificity 0,1,1) outranked `.nav-cta` (0,1,0) and repainted the CTA
  label with `--tm-text-secondary`, i.e. mostly invisible on its dark fill. The rule is
  now `.site-nav a:not(.nav-cta)`, and `.nav-cta` keeps its own colour.
- If your overrides relied on `.site-nav a` reaching the CTA, put `.nav-cta` in the
  selector instead.

### Fixed — no horizontal scroll at 320px

- `.site-nav` was a single flex line. It could not shrink below the width of its own
  one-line content and pushed the page to ~501px on a 320px viewport; with
  `flex-wrap: wrap` it measures 305px. Nothing changes above the breakpoint, so desktop
  headers look exactly as before.
- `.trust-platforms` and `.trust-platforms ul` now wrap as well.
- New section 27, "Grid item minimum size": grid items default to `min-width: auto`, so
  a child with `min-width: max-content` (a code window, a long mono string) kept its
  column from shrinking and widened the page. `.hero-grid > *`, `.contact-grid > *` and
  `.workflow-grid > *` now set `min-width: 0`. If you build your own split grid in the
  same style, give its direct children the same declaration.

### Added — hero demo rules are part of the system

These classes existed only in the component preview's private copy of the CSS, so
`templates/hero.html` referenced classes the system never defined. They now ship in
`tom-modern.css`:

| Group | Classes |
|---|---|
| Panel | `.hero-panel` (`min-width: 0`), `.hero-visual` (`padding: 0`, `overflow: hidden`) |
| Metrics strip | `.visual-topline`, `.visual-metrics`, `.visual-metrics article`, `.visual-metrics strong`, `.visual-metrics span` |
| Canvas | `.visual-canvas` |
| Signal cards | `.signal-stack`, `.signal-card`, `.signal-label`, `.signal-card h3`, `.signal-card p` |
| Log | `.visual-log`, `.visual-log > div`, `.log-label`, `.visual-log p` |

- `.visual-metrics` is a 3-column grid that collapses to one column below 560px.
- The heading rules now match `.hero h1` **and** `.hero-grid h1`. `templates/hero.html`
  uses `<div class="container hero-grid">` with no `.hero` element, so its `<h1>` had
  been unstyled; it now gets the intended size, weight and tracking (`max-width: 740px`).

### Changed — section numbering

The old "27. RESPONSIVE" block is now 28, because the grid-minimum block took 27. This is
comment-only; no selector depends on it.

### Compatibility

No class was renamed or removed and no token was dropped, so templates and existing pages
keep working as they are. The only markup-side action is the font `<link>`, and it is
optional.
