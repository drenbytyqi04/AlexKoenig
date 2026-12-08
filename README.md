# Alex F. Koenig — Personal Website

A minimal portfolio site (font: Crimson Text) built with **Next.js (App Router, JavaScript)**, **React**, **Tailwind CSS** and **Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content

All texts, links, email and the portrait live in **`content/site.js`**:

- `intro` — the large paragraphs at the top of the home page
- `bio` — the long biography (`*text*` = italic, `[text](url)` = link)
- `portrait` — put your photo in `/public` (e.g. `portrait.jpg`) and update `src`, `alt`, `credit`
- `email` — where contact form messages are sent
- `instagram` — Instagram link

## Pages

- `/` — Home: intro + portrait and biography
- `/contact` — Contact form

## Deploy

Push to GitHub and import the repository on [Vercel](https://vercel.com) — no configuration needed.
