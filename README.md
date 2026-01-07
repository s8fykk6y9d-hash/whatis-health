# What Is Health

A static site for evidence-based health information, built with [Eleventy](https://www.11ty.dev/) and styled with a brutalist lab aesthetic.

## Quick Start

```bash
# Install dependencies
npm install

# Run locally (with hot reload)
npm start

# Build for production
npm run build
```

The site will be available at `http://localhost:8080`. The built site outputs to `_site/`.

## Adding Content

### Adding an Article

1. Create a new `.md` file in `src/content/articles/`
2. Add frontmatter at the top of the file:

```yaml
---
title: "Your Article Title"
description: "A brief description for previews and SEO"
date: 2025-01-15
category: "Optional Category"
---

Your article content here...
```

3. Save the file
4. The article will automatically appear on the home page and at `/articles/your-file-name/`

**Frontmatter fields:**
- `title` (required): The article title
- `description` (optional but recommended): Shows in article header and used for SEO
- `date` (optional): Publication date in YYYY-MM-DD format. Determines sort order on home page
- `category` (optional): Displayed in article header. Prepared for future grouping feature

### Adding a Patient Resource

1. Create a new `.md` file in `src/content/patient-resources/`
2. Add frontmatter:

```yaml
---
title: "Resource Title"
description: "Brief description for the card preview"
category: "Optional Category"
---

Your resource content here...
```

3. Save the file
4. The resource will automatically appear on the Patient Info page (`/patient-info/`) and be accessible at `/patient-info/your-file-name/`

### Adding a Doctor Resource

1. Create a new `.md` file in `src/content/doctor-resources/`
2. Add frontmatter:

```yaml
---
title: "Resource Title"
description: "Brief description for the card preview"
category: "Optional Category"
---

Your resource content here...
```

3. Save the file
4. The resource will automatically appear on the Doctor Info page (`/doctor-info/`) and be accessible at `/doctor-info/your-file-name/`

## Using with Obsidian

You can edit content directly in Obsidian:

1. Open the `src/content/` folder as an Obsidian vault (or add it to an existing vault)
2. Edit markdown files as normal
3. Frontmatter appears at the top of each file between `---` markers
4. Save changes, commit, and push to deploy

**Tips:**
- Use Obsidian's "Properties" view to edit frontmatter visually
- The `description` field is what appears on resource cards—keep it concise
- File names become URL slugs, so use lowercase with hyphens: `my-new-article.md`

## File Structure

```
src/
├── _data/
│   ├── navigation.json    # Top nav links
│   └── site.json          # Site title and metadata
├── _includes/
│   └── specimen-card.njk  # Resource card component
├── _layouts/
│   ├── base.njk           # Base HTML template
│   ├── article.njk        # Article page layout
│   └── resource.njk       # Resource page layout
├── content/
│   ├── articles/          # Drop article .md files here
│   ├── patient-resources/ # Drop patient resources here
│   └── doctor-resources/  # Drop doctor resources here
├── css/
│   └── style.css          # All styling
├── index.njk              # Home page
├── patient-info.njk       # Patient listing page
└── doctor-info.njk        # Doctor listing page
```

## Customisation

### Changing Navigation

Edit `src/_data/navigation.json`:

```json
[
  { "label": "Home", "url": "/" },
  { "label": "Patient Info", "url": "/patient-info/" },
  { "label": "Doctor Info", "url": "/doctor-info/" }
]
```

### Changing Site Title

Edit `src/_data/site.json`:

```json
{
  "title": "What Is Health",
  "description": "Evidence-based health information",
  "url": "https://whatis.health"
}
```

### Styling

All styles are in `src/css/style.css`. The file uses CSS custom properties (variables) at the top—adjust colours, fonts, and spacing there.

Key variables:
- `--color-bg`: Page background (pale beige)
- `--color-surface`: Card/content background (off-white)
- `--color-text`: Main text colour
- `--color-border`: Border colour
- `--color-accent`: Link colour
- `--font-body`: Body text font
- `--font-mono`: Monospace font (labels, metadata)
- `--font-heading`: Heading font

## Future: Adding Categories/Subheadings

The `category` field in frontmatter is already supported but not currently used for grouping. To enable category-based organisation:

1. Resources already have `category` in their frontmatter
2. Modify `src/patient-info.njk` or `src/doctor-info.njk` to group by category:

```njk
{%- set categories = collections.patientResources | groupBy("data.category") %}
{%- for category, resources in categories %}
<h2>{{ category }}</h2>
<div class="resource-grid">
  {%- for resource in resources %}
  ...
  {%- endfor %}
</div>
{%- endfor %}
```

You'll need to add a `groupBy` filter to `.eleventy.js`:

```js
eleventyConfig.addFilter("groupBy", function(collection, key) {
  const groups = {};
  collection.forEach(item => {
    const value = item.data[key] || "Uncategorised";
    if (!groups[value]) groups[value] = [];
    groups[value].push(item);
  });
  return Object.entries(groups);
});
```

## Deployment

### GitHub Pages

1. Push to GitHub
2. In repository Settings → Pages, set source to GitHub Actions
3. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install and Build
        run: |
          npm ci
          npm run build
          
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./_site
```

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `_site`

### Cloudflare Pages

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `_site`

## Specimen Card Numbering

Resources display with auto-generated reference numbers:
- Patient resources: P-001, P-002, P-003...
- Doctor resources: D-001, D-002, D-003...

Numbers are assigned based on alphabetical order by title. If you need stable numbers that don't change when new resources are added, you can add a `sortOrder` field to frontmatter and modify the collection sorting in `.eleventy.js`.

## Browser Support

The site uses modern CSS (custom properties, grid) and works in all current browsers. Print styles are included for clean document printing.

## License

Content and code are separate concerns—adapt licensing as appropriate for your use case.
