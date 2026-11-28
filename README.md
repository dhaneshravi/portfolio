# Dhaneshkumar — Senior .NET Backend Engineer

A professional portfolio built with React, TypeScript and Vite, published at https://dhaneshravi.github.io/portfolio/.

## Run locally

1. Install Node.js 22 and run `npm ci`.
2. Run `npm run dev`.
3. Run `npm run build` to type-check and generate `dist/`.

For a production-equivalent GitHub Pages build in PowerShell:

```powershell
$env:PAGES_BASE_PATH = '/portfolio/'
npm run build
npm run preview
```

## Maintain the portfolio

- `src/content.ts`: professional experience, case studies and skill categories.
- `src/App.tsx`: page structure, contact links, work preferences and availability.
- `src/styles.css`: existing dark navy, blue and teal design; responsive layouts and reduced-motion support.
- `index.html`: title, description, canonical URL, social metadata and Person structured data.
- `public/photo.jpg`: professional portrait.
- `public/favicon.svg`: DV tab icon.
- `public/Dhaneshkumar_CV.docx`: existing downloadable Word CV. No current master PDF was supplied for the November 2026 website update. Replace with the verified current master CV when available, update the link and format label in `src/App.tsx`, and check that the file is suitable for public distribution. The website update does not update the CV itself.

Availability is currently set to the second week of January 2027. Update the hero availability band, contact heading and social description when it changes.

## Deployment

Push to `main` to trigger `.github/workflows/deploy.yml`. GitHub Actions installs dependencies, runs the production build and deploys `dist/` to GitHub Pages. Repository Settings → Pages must use **GitHub Actions** as the source.

The workflow supplies the repository base path. Public assets in React use `import.meta.env.BASE_URL`; the HTML favicon uses `%BASE_URL%`. Preserve these when changing files so project-site URLs keep working.

## Content standards

The November 2026 content is based on the owner's supplied portfolio brief. Professional case studies describe individual contributions within engineering teams. They intentionally omit customer identities, proprietary code, operational statistics, unverified metrics and sensitive implementation details. Do not add unsupported architecture or infrastructure claims. Older tools remain secondary to the current .NET/Azure stack.

No analytics, tracking scripts or contact form are included. Fonts are currently loaded from Google Fonts. The earlier template's internal legal reminder has been removed from the public footer; this does not establish that the site meets any particular legal requirements.
