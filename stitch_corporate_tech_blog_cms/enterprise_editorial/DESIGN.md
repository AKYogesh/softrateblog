---
name: Enterprise Editorial
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf3'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d5e3fc'
  on-surface: '#0d1c2e'
  on-surface-variant: '#424752'
  inverse-surface: '#233144'
  inverse-on-surface: '#eaf1ff'
  outline: '#727784'
  outline-variant: '#c2c6d4'
  surface-tint: '#0b5cba'
  primary: '#004590'
  on-primary: '#ffffff'
  primary-container: '#0b5cba'
  on-primary-container: '#c8d9ff'
  inverse-primary: '#abc7ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#2f2ebe'
  on-tertiary: '#ffffff'
  tertiary-container: '#494bd6'
  on-tertiary-container: '#d6d5ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#004590'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#f8f9ff'
  on-background: '#0d1c2e'
  surface-variant: '#d5e3fc'
  editorial-navy: '#0F172A'
  cms-surface-subtle: '#F8FAFC'
  border-crisp: '#E2E8F0'
  status-success: '#189848'
  status-danger: '#E42528'
typography:
  display-hero:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-editorial-lead:
    fontFamily: Newsreader
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-editorial:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  body-ui:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-ui-medium:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.05em
  code-inline:
    fontFamily: monospace
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system pairs the authoritative polish of global enterprise software with the refined readability of modern high-volume editorial publications. Built to serve two distinct personas—public-facing executive readers seeking deep technical insight and internal CMS operators orchestrating multi-channel content—the aesthetic emphasizes structured clarity, typographic poise, and quiet technological confidence.

The visual style blends **Corporate Modern** with **Refined Editorialism**:
- **Content-First Architecture:** Utilitarian UI chrome recedes into subtle tones, allowing editorial prose, rich code snippets, and operational metrics to lead.
- **Precision Density:** Clean gridlines, strict typographic hierarchy, and balanced whitespace provide the structure required for heavy content ingestion without cognitive fatigue.
- **Corporate Poise:** Avoids frivolous novelty or consumer micro-trends; leans into crisp hairline dividers, subtle tactile surfaces, and deliberate accentuation.

## Colors

The palette grounds high-throughput reading environments in reliable slate and deep navy hues, illuminated by energetic digital primaries.

- **Primary (`#0B5CBA`):** Derived from classical corporate blue, refined for high contrast on digital displays. Used for primary CTAs, active CMS states, active pagination, and anchor links.
- **Secondary (`#0D9488`):** Electric teal accent providing modern editorial dynamism. Utilized for feature tags, content category badges, and data visualization highlights.
- **Tertiary (`#6366F1`):** Vibrant indigo used to signify developer utilities, code block accents, and workflow actions inside administrative screens.
- **Neutral (`#475569`):** Balanced slate ensuring high-legibility body text, muted meta-information, and crisp interface scaffolding.
- **Semantic & Editorial Tokens:**
  - `editorial-navy` (`#0F172A`): Deep ink reserved for primary editorial headlines and prominent navigational sidebars.
  - `cms-surface-subtle` (`#F8FAFC`): Base canvas for reader article containers and admin backplanes.
  - `border-crisp` (`#E2E8F0`): Hairline division for table rows, card separators, and inspector panels.
  - `status-success` (`#189848`) and `status-danger` (`#E42528`): Core indicators for publication statuses, draft states, and validation banners.

## Typography

The dual-type system bridges classical editorial gravitas with contemporary interface engineering:
- **Headlines & Feature Storytelling (Newsreader):** Brings traditional journalism authority to long-form blog headlines, pull quotes, and hero features. Tight letter spacing prevents display titles from feeling archaic.
- **Interface & Operational Prose (Inter):** Serves all administrative consoles, technical data grids, UI labels, and long-form body text. Its neutral neo-grotesque proportion ensures fatigue-free scanning across dense CMS controls and multi-paragraph technical documentation.
- **Hierarchy Rules:** 
  - Standard editorial body text utilizes `16px` at a generous `28px` line height to ensure optimum reading pace across high-resolution displays.
  - Category tags, metadata labels, and table column headers utilize uppercase transformation with letter-spacing tracking (`0.04em` to `0.05em`) to balance small font sizes.

## Layout & Spacing

The layout balances dual modes: an editorial-centric reading container and a high-utility CMS management console.

### Grid Foundations
- **Public Editorial Layout:** A 12-column fluid grid system bounded by a max-width of `1280px` for discovery feeds and archive listings. Long-form article reading views restrict the central reading column to a dedicated `720px` to maintain an optimal 65–75 character measure per line, flanked by dynamic sidebars for tables of contents and contextual author notes.
- **CMS Admin Workspace:** A fluid multi-pane layout featuring an expandable `260px` fixed navigation drawer, an optional contextual inspector dock (`320px`), and a fluid content workspace with `gutter` spacing of `1.5rem`.

### Form-Factor Adaptation
- **Mobile (< 768px):** Single-column layout. Margin compresses to `1rem` (`margin-mobile`), table horizontally scrolls within nested cards, and sidebars collapse into bottom sheets or drawer overlays.
- **Tablet (768px - 1024px):** 8-column layout. Metadata collapses below primary titles; two-card grid rhythm for featured articles.
- **Desktop (> 1024px):** 12-column layout. Unfolds full side-by-side editing previews, live telemetry sidebars, and three-column archive cards.

## Elevation & Depth

Visual hierarchy relies on structural hairline separation combined with soft, directional ambient shadows to convey technical sophistication without visual clutter.

- **Low-Contrast Hairlines:** The predominant structural separator. All article cards, navigation bars, and data grid rows employ a crisp `1px` border using `border-crisp`. This anchors layout items to the canvas without requiring heavy drop-shadows.
- **Ambient Shadow System:**
  - *Resting Cards & CMS Panels:* Ambient low-opacity blur: `0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)`.
  - *Interactive Hover:* Subtle lift: `0 8px 16px -4px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.03)`.
  - *Floating Menus & CMS Modals:* Elevated focus: `0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 10px 10px -5px rgba(15, 23, 42, 0.04)`.
- **Tonal Layering:** Deep CMS background (`cms-surface-subtle`) houses pure white (`#FFFFFF`) work surfaces, creating natural depth without physical extrusion.

## Shapes

This design system employs a **Soft** shape language (`roundedness: 1`), providing an architectural, corporate, and precise demeanor.

- **Base Radius (0.25rem / 4px):** Standard form controls, input fields, inline buttons, dropdown triggers, and administrative table badges.
- **Larger Containers (0.5rem / 8px):** Article showcase cards, modal dialogs, flyout sheets, and media preview wrappers.
- **Editorial Chips (0.25rem / 4px or pill alternative):** Category tags, meta badges, and status labels maintain clean rectangular forms with subtle softening, avoiding overly toy-like circular pill treatments to preserve corporate sobriety.

## Components

### Buttons
- **Primary:** Solid `#0B5CBA` background with `#FFFFFF` text. Medium weight, `0.25rem` radius, subtle top-edge highlight inset. States: Hover deepens to `#094B96`; Active scales down to `0.98`.
- **Secondary / Outlined:** Crisp `1px` border in `border-crisp`, `#0F172A` text, transparent background. Transitions to `#F8FAFC` background on hover.
- **Tertiary / Ghost:** Borderless, neutral text turning primary blue on hover; used inside dense table toolbars.

### Article Cards & Grids
- **Editorial Card:** Pure white background, `1px` solid `border-crisp`, `0.5rem` radius. Contains image container with a 16:9 ratio, an overline category chip in secondary teal (`#0D9488`), a Newsreader display title, and author/date metadata line. Subtle upward shift on hover with ambient shadow bloom.

### Data Tables (CMS)
- Crisp tabular borders with zero vertical lines and explicit horizontal dividers. Header row features uppercase `label-md` typography in slate neutral on `cms-surface-subtle`. Alternating rows feature instant highlight on hover. Right-aligned actions container hosts ghost buttons for editing, status toggling, and article scheduling.

### Input Fields & Controls
- **Inputs:** `1px` border using `border-crisp` resting. Focused states produce a solid `1px` `#0B5CBA` outline backed by an ambient glow ring (`0 0 0 3px rgba(11, 92, 186, 0.15)`).
- **Checkboxes & Radios:** Rigid `4px` radius for checkboxes; precise `2px` inset dot for radios. Active state painted in primary blue.

### Chips & Badges
- **Status Chips:** Draft (Slate tint), In Review (Indigo tint), Published (Success green `#189848` tint), Archived (Subtle gray). Constructed with 8px vertical padding, uppercase `label-sm`, and an optional 6px circular pulse dot.
- **Taxonomy Tags:** Low-saturation teal background with high-contrast text, ideal for technical topics (e.g., "Cloud Architecture", "DevOps", "Enterprise AI").

### Content Authoring Utilities
- **WYSIWYG Inspector Toolbar:** Fixed or floating ribbon with hairline dividers, monospaced code insertion shortcuts, and live status readouts (word count, reading time, SEO score indicator).