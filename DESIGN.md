# Design System: Brutalist Lab Aesthetic

This document captures the design principles and rationale for the What Is Health website. Use this as the authoritative reference for all visual and stylistic decisions.

## Aesthetic Overview

The site uses a **brutalist lab aesthetic** inspired by mid-20th century technical documentation, laboratory reports, and scientific publications. The style conveys systematic rigor, careful documentation, and institutional seriousness.

### What It Communicates
- Systematic thinking
- Rigorous methodology
- Careful documentation
- Institutional credibility
- Precision
- Evidence-based approach

### Aesthetic References
- 1940s–1970s laboratory notebooks
- Scientific journal layouts
- Government technical reports
- Quality control documentation
- Engineering specifications
- Research institution publications
- Military or aerospace technical manuals

---

## Core Visual Principles

### 1. Explicit Structural Delineation

Heavy use of visible borders, boxes, and rectangular containers to organize content. More structural lines and boundaries than strictly necessary for function.

- Every section gets a defined boundary
- Content feels "organized into slots" rather than flowing freely
- Think forms, data sheets, lab report templates
- **Corners are always rectangular—no rounding**

### 2. Typography System

Mix of typeface styles working in hierarchy:

| Use | Font | Style |
|-----|------|-------|
| Body text | IBM Plex Sans | Clean, readable |
| Headings | IBM Plex Sans Condensed | Uppercase, tight tracking |
| Labels, metadata, code | IBM Plex Mono | Typewritten feel |

Key typographic treatments:
- **ALL CAPS** for headers, labels, section titles
- Small caps-style labels that announce content: "RESOURCE NO.", "PUBLISHED", "CATEGORY"
- Label-heavy design mimicking standardized forms

### 3. Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Page background | Pale beige (aged paper) | #F5F1E8 |
| Content surface | Off-white | #FDFCF9 |
| Alternate background | Darker beige | #EDE8DC |
| Primary text | Near-black | #1A1A1A |
| Muted text | Dark gray | #4A4A4A |
| Borders | Black | #1A1A1A |
| Light borders | Warm gray | #C4BFB3 |
| Links/accent | Dark blue | #1E3A5F |
| Patient indicator | Muted green | #2D5A3D |
| Doctor indicator | Muted brown | #5A3D2D |

**Overall feel**: Restrained, serious, archival. No bright or saturated colors.

### 4. Layout Philosophy

- Grid-based with clear alignment
- Generous whitespace within tightly structured containers
- Information density without visual clutter
- Modular card-based layouts where each "card" is a distinct documented section
- Horizontal rules and dividing lines to separate content zones

### 5. Borders and Lines

- Primary border weight: 2px
- Heavy border weight: 3px (used for site header/footer, card top borders on mobile)
- Borders are always solid black or near-black
- Light borders (1px, warm gray) for internal divisions within cards

---

## Component Specifications

### Specimen Cards (Resource Cards)

Resources display as index card or specimen label styled tiles. Think of a card catalog or specimen collection labels.

**Structure:**
```
┌─────────────────────────────────────┐
│ HEADER: Index number    ● Indicator │  ← Background: beige
├─────────────────────────────────────┤
│ BODY:                               │  ← Background: off-white
│ TITLE IN CAPS                       │
│ Description in regular text         │
├─────────────────────────────────────┤
│ FOOTER:            View Resource →  │
└─────────────────────────────────────┘
```

**Auto-numbering:**
- Patient resources: P-001, P-002, P-003...
- Doctor resources: D-001, D-002, D-003...
- Numbers assigned by alphabetical title sort

**Indicator dots:**
- Small colored circle (8px)
- Green for patient resources
- Brown for doctor resources
- Provides subtle visual categorization

### Article Pages

**Header section:**
- Beige background
- Metadata displayed as label/value pairs: "PUBLISHED: 6 JAN 2025"
- Title in large uppercase
- Optional description in muted text

**Body section:**
- Off-white background
- Comfortable reading width (65ch max for paragraphs)
- Section headings (h2) have bottom border
- Tables have full grid lines

### Listing Pages (Patient Info, Doctor Info)

**Header:**
- "RESOURCE COLLECTION" label
- Large title
- Description paragraph

**Body:**
- Grid of specimen cards
- 2-3 columns on desktop
- Single column on mobile

### Site Header

- Off-white background
- Heavy bottom border (3px)
- Site title in bordered box, monospace, uppercase, letterspaced
- Navigation as connected rectangular buttons (no gaps between borders)
- Active/hover state: inverted (black background, white text)

### Site Footer

- Heavy top border (3px)
- Monospace text, uppercase, muted color
- Minimal content

---

## Responsive Behavior

### Desktop (>768px)
- Multi-column card grids
- Full specimen card styling

### Mobile (<768px)
- Single column cards
- Cards get heavier top border (3px) to maintain visual separation when stacked
- Navigation buttons wrap
- Reduced padding throughout
- Slightly smaller type scale for headings

### Print
- White background
- No header/footer navigation
- Black text, functional borders only
- URLs printed after links

---

## What to Avoid

These elements break the brutalist lab aesthetic:

- ❌ Rounded corners (always rectangular)
- ❌ Gradients
- ❌ Drop shadows
- ❌ Playful or decorative fonts
- ❌ Bright, saturated colors
- ❌ Flowing, organic layouts
- ❌ Minimalist designs that remove structure
- ❌ Overly slick or "designed" appearance
- ❌ Emojis or decorative icons
- ❌ Animations or transitions (except subtle hover states)

---

## Content Guidelines

### Tone
- Clinical but accessible
- Evidence-based
- Authoritative without being condescending
- Patient resources: clear, supportive, actionable
- Doctor resources: assumes clinical knowledge, practical focus

### Formatting within content
- Use headings to create clear hierarchy
- Tables for data presentation (they fit the aesthetic)
- Bulleted lists sparingly—prefer prose
- Bold for emphasis, not decoration

### Metadata
- Articles: include date, optional category
- Resources: include description (shows on cards), optional category (for future grouping)

---

## Future Considerations

Things designed for but not yet implemented:

1. **Category grouping**: The `category` frontmatter field exists. Can enable grouped headings on listing pages.

2. **Search**: Would need to maintain aesthetic—probably a simple text input with heavy border, results as specimen cards.

3. **Additional sections**: The pattern (listing page + resource cards + individual resource pages) can be replicated for new content types.

---

## Quick Reference: CSS Variables

```css
/* Colors */
--color-bg: #F5F1E8;
--color-bg-alt: #EDE8DC;
--color-surface: #FDFCF9;
--color-text: #1A1A1A;
--color-text-muted: #4A4A4A;
--color-border: #1A1A1A;
--color-border-light: #C4BFB3;
--color-accent: #1E3A5F;
--color-indicator-patient: #2D5A3D;
--color-indicator-doctor: #5A3D2D;

/* Typography */
--font-body: "IBM Plex Sans", system-ui, sans-serif;
--font-mono: "IBM Plex Mono", monospace;
--font-heading: "IBM Plex Sans Condensed", system-ui, sans-serif;

/* Borders */
--border-weight: 2px;
--border-weight-heavy: 3px;
```
