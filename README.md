# Arpita Islam Portfolio

A responsive React + Vite personal portfolio.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Add your own images and CV

Put your files here:

- `public/images/profile.jpg` — your profile photograph.
- `public/Arpita-Islam-CV.pdf` — your latest CV PDF.
- Optional project screenshots: `public/images/driver-monitoring.jpg`, `eurosat.jpg`, `saferoute.jpg`, `facebook-system.jpg`, `road-accident.jpg`, `course-registration.jpg`.

The current project cards use illustrated emoji artwork, so the site still works before you add screenshots. To use real project images later, edit `src/data/projects.js` and the `ProjectCard` component in `src/App.jsx`.

## Update project links

Open `src/data/projects.js`. Replace any GitHub profile fallback links with the exact repository URL for that project. Add a live demo URL in the `demo` field only if you have a working public demo.

## Build for deployment

```bash
npm run build
```

The production website is created in the `dist` folder.
