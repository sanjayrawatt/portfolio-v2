# Sanjay Singh Rawat — Portfolio v2

A one-page portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4. The page is prerendered at build
time, so the HTML arrives ready and the first paint does not wait for JavaScript.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values
npm run dev
```

## Scripts

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the dev server (http://localhost:5173)         |
| `npm run build`     | Type-check, build, and prerender `dist/index.html`   |
| `npm run preview`   | Serve the production build locally                   |
| `npm run lint`      | Run ESLint                                           |
| `npm run typecheck` | Run the TypeScript compiler only                     |

## Editing content

All text lives in `src/data/`:

- `site.ts`: name, email, resume link, social links, navbar links
- `projects.ts`: projects; the ones with a screenshot appear in the laptop showcase
- `work.ts`: experience, RxMen highlights and the case study steps
- `glance.ts`: tools, contest ratings and education

Project screenshots live in `src/assets/projects/` (960 px and 1800 px WebP).

## Motion

The laptop showcase, compare bars and stacking cards use CSS scroll-driven animations (`src/styles/motion.css`),
with no animation library. Browsers without support, and visitors with reduced motion turned on, get a static layout.

## Contact form

The form sends mail through [EmailJS](https://www.emailjs.com/). Set these env vars in `.env.local` and on the host:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The template receives `name`, `email`, `message` and `time`.
