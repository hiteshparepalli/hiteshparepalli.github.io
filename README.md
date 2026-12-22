# hiteshparepalli.github.io

Personal engineering portfolio for **Pavan Hitesh Parepalli** — *Lead QA Automation Architect & AI Forward Deployed Engineer*, highlighting testing leadership, cross-country onshore–offshore delivery, enterprise test solutions (**`AegisFramework`**, **SRE Unified Quality App**, **Aegis Platform**, emulators, synthetic data generators, and zero-code tooling), and 13+ years of FinTech/Quality Engineering experience.

Live URL: `https://hiteshparepalli.github.io`

## Stack

- **React 19** + **TypeScript** + **Vite 6** + **Tailwind CSS v4**
- **Lucide Icons**
- Automated **GitHub Actions** deployment to **GitHub Pages** (`.github/workflows/pages.yml`)

## Local Development

```bash
npm install
npm run dev
```

Build & verify production bundle:

```bash
npm run build
npm run preview
```

## Publishing to GitHub Pages

1. Create a public GitHub repository named **`hiteshparepalli.github.io`** under `hiteshparepalli`.
2. Initialize and push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin git@github.com:hiteshparepalli/hiteshparepalli.github.io.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
4. The workflow deploys automatically on every push to `main`.
