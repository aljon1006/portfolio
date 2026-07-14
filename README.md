# Aljon C. Acuña — Portfolio

A software-engineer portfolio styled as a terminal/IDE dashboard: file-tree navigation,
a live status bar, log-styled experience cards, and a working interactive terminal you
can type real commands into (`whoami`, `skills`, `experience`, `contact`).

Built with **React + Vite + Tailwind CSS**, icons from **lucide-react**.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`, ready to deploy to any static host
(Vercel, Netlify, GitHub Pages, etc.).

## Project structure

```
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx      # React entry point
    ├── App.jsx       # Portfolio component (all sections + interactive terminal)
    └── index.css     # Tailwind directives + font import
```

## Customizing

- Edit content (experience, skills, projects) directly in the arrays near the top of `src/App.jsx`.
- Colors/tokens live in the `T` object at the top of `src/App.jsx`.
- Terminal commands are defined in the `COMMANDS` object inside the `InteractiveTerminal` component.
