# Kuba Kawulak — Personal portfolio

Static personal portfolio for Kuba Kawulak. It presents an honest introduction, two AI-assisted personal projects, and a GitHub contact link. PointEdge is a closed project. Project page previews are reconstructions and synthetic demonstrations, not live services.

## Run locally

Requires Node.js 20 or later.

```bash
npm run check
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:4321. The site has no runtime dependencies or backend.

## Content and project pages

Edit `index.html` for the home page and `home.js` for the local Polish/English switch and reveal effects. Edit `project-pointedge.html` and `project-scraper.html` for project details. `styles.css` contains the shared visual styles. `project.js` powers the local synthetic scraper simulation. Add verified contact information only when it is available.

## Publish the three repositories

Create these public GitHub repositories with the exact names `dcxml67.github.io`, `pointedge-portfolio`, and `pointedge-scraper-portfolio`. Upload each corresponding local folder as a separate repository. Do not copy one project's files into another repository. The cleaned project folders contain no Git history.

For this portfolio repository, select **Settings → Pages → GitHub Actions**. The workflow at `.github/workflows/deploy.yml` runs checks, tests, builds the static `dist` folder and deploys it to https://dcxml67.github.io. The two project repositories are linked from the portfolio only after they become public.

Review third-party asset and data rights before publishing project source. No production sports dataset is included in the portfolio.
