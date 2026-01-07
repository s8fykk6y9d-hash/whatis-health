# What Is Health - Project Context

Use this file to bootstrap a new Claude chat session for working on this project.

## Project Overview

A static site for evidence-based health information built with Eleventy, styled with a brutalist lab aesthetic (heavy borders, monospace labels, specimen card tiles, pale beige backgrounds, institutional feel).

**Live context**: This is for whatis.health, a health information site run by a GP/Clinical Director in Brisbane.

## Tech Stack

- **Eleventy (11ty)** - Static site generator
- **Nunjucks** - Templating
- **Vanilla CSS** - Custom properties, no framework
- **IBM Plex fonts** - Sans, Sans Condensed, Mono

## File Structure

```
src/
├── _data/
│   ├── navigation.json      # Nav links
│   └── site.json            # Site metadata
├── _includes/
│   └── specimen-card.njk    # Resource card component
├── _layouts/
│   ├── base.njk             # Base HTML
│   ├── article.njk          # Article pages
│   └── resource.njk         # Resource pages
├── content/
│   ├── articles/            # Blog-style articles (date-sorted)
│   │   └── articles.json    # Default layout/permalink
│   ├── patient-resources/   # Patient-facing resources (P-001, P-002...)
│   │   └── patient-resources.json
│   └── doctor-resources/    # Clinician resources (D-001, D-002...)
│       └── doctor-resources.json
├── css/
│   └── style.css            # All styling
├── index.njk                # Home page
├── patient-info.njk         # Patient listing (/patient-info/)
└── doctor-info.njk          # Doctor listing (/doctor-info/)
```

## Key Design Decisions

1. **Two page types**: Articles (long-form) and Listing pages (grids of specimen cards)
2. **Auto-generated numbering**: P-001, D-001 etc based on alphabetical title sort
3. **Folder-based collections**: Drop markdown in folder → appears on site
4. **Category field**: In frontmatter but not yet used for grouping (future feature)
5. **Description field**: Shows on cards and in meta tags

## Frontmatter Patterns

**Article:**
```yaml
---
title: "Article Title"
description: "For SEO and previews"
date: 2025-01-15
category: "Optional"
---
```

**Resource:**
```yaml
---
title: "Resource Title"
description: "Shows on specimen card"
category: "Optional - for future grouping"
---
```

## Commands

```bash
npm install    # Install dependencies
npm start      # Dev server with hot reload
npm run build  # Production build to _site/
```

## Design System Summary

- **Colors**: `--color-bg: #F5F1E8` (pale beige), `--color-surface: #FDFCF9`, `--color-border: #1A1A1A`
- **Fonts**: IBM Plex Sans (body), IBM Plex Sans Condensed (headings), IBM Plex Mono (labels/metadata)
- **Borders**: Heavy (2-3px), rectangular corners, visible structural delineation
- **Cards**: Specimen/index card style with header (index number + indicator dot), body (title + description), footer (link text)

## What's Been Built

- 3 sample articles
- 5 patient resources
- 5 doctor resources
- Full responsive CSS with print styles
- README with deployment instructions (GitHub Pages, Netlify, Cloudflare)

## Likely Next Tasks

- Review/refine the visual design
- Add real content
- Deploy to hosting
- Enable category grouping on listing pages
- Add search functionality
- Add RSS feed for articles
