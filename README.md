# Rithikka A — Portfolio

A premium, dark, recruiter-facing developer portfolio built with React, Vite,
Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` outputs static files to `dist/`, deployable to Vercel,
Netlify, GitHub Pages, or any static host.

## Before you launch this

A few placeholders need real values — search the codebase for these strings:

- **`YOUR_GITHUB_URL`**, **`YOUR_LINKEDIN_URL`**, **`YOUR_EMAIL_ADDRESS`**,
  **`YOUR_LEETCODE_URL`** — in `src/data/profile.js`
- **`YOUR_GITHUB_URL`** per project — in `src/data/projects.js` (add live demo
  URLs too, where applicable)
- **`PLACEHOLDER_DATES`** for each internship — in `src/data/profile.js`
- **`PLACEHOLDER_YEAR`** / **`PLACEHOLDER_ISSUER`** for certifications — in
  `src/data/profile.js`
- **CGPA** — add the real value to `education.cgpa` in `src/data/profile.js`
  once confirmed (currently `null`, which hides the CGPA badge)
- **Resume file** — drop the actual PDF at `public/resume/Rithikka_A_Resume.pdf`
  (see `public/resume/README.txt`)
- **Contact form** — `src/sections/Contact.jsx` has a working, accessible
  form (name / email / message) that isn't wired to a backend yet. Connect
  it to Formspree, EmailJS, or your own API in the `handleSubmit` function.

## Structure

```
src/
├── components/     Navbar, Footer, ProjectCard, ProjectModal, SectionHeading
├── sections/        Hero, About, Skills, Projects, Experience, Education,
│                     Certifications, GithubActivity, ResumeCTA, Contact
├── data/             projects.js, skills.js, profile.js — all editable content
├── App.jsx
├── main.jsx
└── index.css
```

All content lives in `src/data/` — edit those files to update copy, projects,
skills, or links without touching component code.

## Design notes

- Background: deep charcoal (`#0B0E14`), not pure black.
- Accents: signal cyan (`#4DD8C0`) as primary, signal violet (`#7C89FF`) as
  secondary — chosen to read as "circuit / signal," tying back to Rithikka's
  ECE background, rather than a generic SaaS gradient.
- Type: Space Grotesk (display), Inter (body), JetBrains Mono (code/labels).
- The hero's animated line traces a sine wave settling into a digital pulse —
  a visual metaphor for the ECE → software engineering journey, echoed again
  in the "Engineering Journey" timeline in the Skills section.
- `prefers-reduced-motion` is respected globally via `index.css`.

## A note on this build

This project was generated in an environment without outbound network
access, so `npm install` could not be run here to verify the production
build. The code follows standard, current APIs for React 18, Vite 5,
Tailwind 3, and Framer Motion 11 — running `npm install && npm run build`
locally is the next step, and any dependency-version hiccups should be
quick to resolve.
