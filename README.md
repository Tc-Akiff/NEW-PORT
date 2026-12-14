# Muhammad Akiff Azraei — Portfolio Website

Minimalist editorial portfolio built with **React**, **Vite**, and **Tailwind CSS**, showcasing selected films, corporate productions (PSUKPP), MBOT credentials (`QT25100169`), and the **Infinite Vizual** curriculum platform.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Auto-deploy to GitHub Pages
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js       # Profile, projects, timeline, skills & curriculum
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── WorksSection.jsx
        ├── AboutSection.jsx
        ├── CurriculumSection.jsx
        ├── ContactSection.jsx
        ├── VideoModal.jsx
        ├── ResumeModal.jsx
        └── Footer.jsx
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploying to GitHub Pages

1. Upload all files in this repository to GitHub (branch `main`).
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) will automatically install dependencies, build `dist/`, and publish your site.
