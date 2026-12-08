# Alex F. Koenig — Personal Website

A minimal portfolio site (fonts: Crimson Text for headings and intro, PT Serif for body text) built with **Next.js (App Router, JavaScript)**, **React**, **Tailwind CSS** and **Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content

All texts, links, email and the portrait live in **`content/site.js`**:

- `intro` — part 1: large paragraphs at the top (Crimson Text)
- `bio` — part 2: smaller text next to the portrait (PT Serif) (`*text*` = italic, `[text](url)` = link)
- `portrait` — put your photo in `/public` (e.g. `portrait.jpg`) and update `src`, `alt`, `credit`
- `email` — where contact form messages are sent
- `instagram` — Instagram link

## Pages

- `/` — Home: intro + portrait and biography
- `/contact` — Contact form

## Deploy

Push to GitHub and import the repository on [Vercel](https://vercel.com) — no configuration needed.
