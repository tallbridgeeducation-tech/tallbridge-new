# Tall Bridge Education

This React and Vite project contains the seven pages from the existing Tall Bridge preview. It keeps the original page URLs, styles, media and translation files.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The student dashboard is at `/student.html`.

```sh
npm run build
npm run preview
```

The production build goes into `dist/`. Serve that directory with a static web host.

## Where to edit

- `src/pages/` contains the React JSX page layouts.
- `src/behavior/` contains the existing JavaScript interactions, including the tutor directory and booking preview, Lizzy, language switching and the student dashboard.
- `public/` contains stylesheets, translations and media.

Sign-in, booking, lesson data and progress reports are preview features. The export includes no production authentication, payments, student database or ClassIn account integration.
