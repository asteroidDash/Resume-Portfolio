# Resume-Portfolio

Personal engineering portfolio website for Saayan Dash.

**Live site:** Configure GitHub Pages for this repository after the initial deployment check.  
**Source repository:** https://github.com/asteroidDash/Resume-Portfolio

## Structure

```text
Resume-Portfolio/
├── index.html
├── assets/
│   ├── styles.css
│   └── main.js
├── data/
│   └── projects.json
└── README.md
```

## How the site works

- `index.html` defines the page structure and sections.
- `assets/styles.css` contains the responsive visual design.
- `assets/main.js` loads and renders project cards.
- `data/projects.json` is the project-content source used by the website.

The portfolio is intentionally static and dependency-free. GitHub is the source-control and content backend; the project metadata is read from the repository when the site is served.

## Add a project

Add a new object to the `projects` array in `data/projects.json`:

```json
{
  "slug": "project-slug",
  "title": "Project title",
  "category": "Mechanical Design",
  "status": "In progress",
  "summary": "A factual summary of the engineering work.",
  "tags": ["CAD", "Analysis"],
  "repository": "https://github.com/asteroidDash/repository-name",
  "visual": "orbit",
  "artLabel": "PROJECT / DISCIPLINE"
}
```

Supported category filters currently include `Mechanical Design` and `Engineering Computing`. If you add a new category, add a matching filter button in `index.html`.

## Deploy with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the Pages build to complete.
5. The expected site address is `https://asteroiddash.github.io/Resume-Portfolio/`.

## Publishing and content policy

Only publish project information, photographs, simulation data and documents that are approved for public distribution. Clearly distinguish proposal concepts, calculations, simulations and measured test results. Do not publish private team details or confidential institutional files.
