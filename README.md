# Suraj Thorat — Portfolio (Static Version)

A fully static React + Vite portfolio. No backend, no API, no database required.
All data (projects, skills, timeline) is hardcoded directly in the components.

## Folder Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── resume.pdf          ← add your actual resume PDF here
└── src/
    ├── main.jsx             ← app entry point, wraps App in BrowserRouter
    ├── App.jsx               ← route definitions
    ├── index.css              ← Tailwind + global styles/animations
    ├── components/
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Projects.jsx      ← static project data lives here (allProjects array)
        └── Contact.jsx       ← contact form uses mailto:, no backend call
```

## What changed from the dynamic version

- **Projects.jsx**: removed the `useProjects()` API hook and Express/MongoDB
  dependency. Projects are now a plain `allProjects` array at the top of the
  file — edit it directly to add/remove/update projects.
- **Contact.jsx**: removed the broken `api.post('/api/contact', form)` call.
  Submitting the form now opens the visitor's email client via a `mailto:`
  link, pre-filled with their name, email, and message. No server needed.
- Everything else (Home, About, Navbar, Footer) was already static and is
  unchanged.

## Running locally

```bash
npm install
npm run dev
```

## Building for production

```bash
npm run build
```

This outputs a `dist/` folder you can deploy anywhere that serves static
files — Vercel, Netlify, GitHub Pages, Cloudflare Pages, or a plain S3 bucket.
No Node.js server or database is needed at runtime.

## Before deploying

- Add your real `resume.pdf` to `public/resume.pdf`
- Double-check the social links, email address, and GitHub URLs in
  `Navbar.jsx`, `Footer.jsx`, `Contact.jsx`, and `About.jsx`
- Replace the placeholder project entries in `Projects.jsx` and
  `Home.jsx` (`featuredProjects`) with your real ones
