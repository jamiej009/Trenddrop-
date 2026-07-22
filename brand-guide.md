# TrendDrop Brand Guide

> **Version 1.0** — Ratified 2026-07-22
> All visual decisions for the TrendDrop storefront and marketing materials.

---

## 1. Logo

### Primary Logo
The TrendDrop logo is an **icon + wordmark** combination. The icon is a stylized water-drop shape (representing curated "drops") in an indigo-to-violet gradient, containing a white upward-trending arrow (representing trends, growth, and discovery). The wordmark reads "Trend**Drop**" in bold geometric sans-serif, with "Drop" accented in the brand primary color.

**Files:**
| File | Use |
|---|---|
| `assets/logo.svg` | Primary vector logo — use everywhere possible |
| `assets/logo.png` | Raster fallback for email, social, external platforms |
| `assets/favicon.svg` | Icon-only mark for favicon, app icons, social avatars |

### Clear Space
Maintain clear space equal to the height of the drop icon on all sides of the logo.

### Minimum Size
- Digital: 120px wide
- Print: 1 inch wide

### Logo Variations
- **Full color on white/light** — default, use always unless constrained
- **White on brand color** — use on indigo (#4F46E5) backgrounds
- **Monochrome dark** — use when color is unavailable; wordmark in #111827, icon gradient replaced with solid #111827

---

## 2. Color Palette

| Role | Name | Hex | Tailwind | Usage |
|---|---|---|---|---|
| **Primary** | Indigo | `#4F46E5` | `indigo-600` | CTAs, links, key accents, "Drop" in wordmark |
| **Secondary** | Emerald | `#10B981` | `emerald-500` | Success states, trust signals, badges, secondary accents |
| **Accent** | Rose | `#F43F5E` | `rose-500` | Sale tags, urgency indicators, limited-edition callouts |
| **Background** | Off-White | `#FAFAFA` | — | Page background, cards on white |
| **Text** | Charcoal | `#111827` | `gray-900` | Body text, headings |
| **Muted Text** | Cool Gray | `#6B7280` | `gray-500` | Secondary text, captions, metadata |
| **Border** | Light Gray | `#E5E7EB` | `gray-200` | Dividers, card borders, input borders |

### Gradient
The logo icon uses a linear gradient from `#4F46E5` (top-left) to `#818CF8` (bottom-right). This gradient can also be used sparingly for hero section accents or feature cards.

---

## 3. Typography

### Headings: **Plus Jakarta Sans**
- **Source:** [Google Fonts](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Weights:** 600 (subheadings), 700 (headings), 800 (hero)
- **CSS import:** `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');`
- **Font stack:** `'Plus Jakarta Sans', system-ui, sans-serif`

### Body: **Inter**
- **Source:** [Google Fonts](https://fonts.google.com/specimen/Inter)
- **Weights:** 400 (body), 500 (emphasis), 600 (strong)
- **CSS import:** `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');`
- **Font stack:** `'Inter', system-ui, -apple-system, sans-serif`

### Type Scale

| Level | Font | Weight | Size / Line | Use |
|---|---|---|---|---|
| Hero | Plus Jakarta Sans | 800 | 3.5rem / 1.1 | Homepage hero headline |
| H1 | Plus Jakarta Sans | 700 | 2.5rem / 1.2 | Page titles |
| H2 | Plus Jakarta Sans | 700 | 1.875rem / 1.3 | Section headings |
| H3 | Plus Jakarta Sans | 600 | 1.5rem / 1.4 | Card titles |
| Body Lg | Inter | 400 | 1.125rem / 1.6 | Lead paragraphs |
| Body | Inter | 400 | 1rem / 1.6 | Body text |
| Caption | Inter | 500 | 0.875rem / 1.5 | Labels, meta, tags |
| Small | Inter | 400 | 0.75rem / 1.4 | Legal, footnotes |

---

## 4. Visual Style Direction

TrendDrop's visual personality is **clean, confident, and current** — premium without being pretentious. The brand sits at the intersection of curated discovery (think product roundups and "best of" lists) and social-media-native DTC energy (bold photography, confident typography, plenty of whitespace).

Key motifs: **upward diagonal lines** (evoking trend charts and momentum), **soft rounded corners** on cards and containers (approachable, not sharp), and **generous whitespace** that lets products breathe. Photography should feel bright, natural-lit, and slightly editorial — not sterile catalog shots.

**Patterns to use:**
- Subtle diagonal-line repeat pattern as a section divider or background accent (using `#E5E7EB` at 20-30% opacity)
- Rounded rectangle containers (`border-radius: 12px` for cards, `8px` for buttons)
- Gradient washes in hero areas (indigo-to-violet at low opacity over white)
- Dotted or dashed accent lines as visual callouts (pricing highlights, feature labels)

---

## 5. Imagery Guidelines

- **Product photos:** Clean, well-lit on white or light neutral backgrounds. Consistent framing across product grid.
- **Lifestyle photos:** Natural light, candid feel, diverse subjects. Avoid overly staged/stock-looking shots.
- **Social assets:** Bold typography overlays on product shots. Always include the TrendDrop logo or icon mark.
- **Illustrations:** Flat vector style, using the brand palette. Rounded shapes, friendly but not childish.

---

## 6. Quick Reference (Tailwind Config)

```js
colors: {
  brand: {
    primary:  '#4F46E5',  // indigo
    light:    '#818CF8',  // indigo-400
    dark:     '#3730A3',  // indigo-800
    secondary:'#10B981',  // emerald
    accent:   '#F43F5E',  // rose
  },
  surface: {
    bg:       '#FAFAFA',
    text:     '#111827',
    muted:    '#6B7280',
    border:   '#E5E7EB',
  }
}
```

---

*Questions? Refer to the lead or designer for brand decisions.*
