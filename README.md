# Papa Daouda NDIAYE — Portfolio

Personal portfolio of a freelance full-stack developer based in Thiès, Senegal.

**Live site:** https://traffy-portfolio.netlify.app

The site itself is in French. It is a single static page covering selected projects, services, background and contact.

## Features

- Dark, cinematic design with film grain and a single taxi-yellow accent
- Pointer-driven spotlight on the hero title
- Live previews of selected client sites on large screens, with a static capture as fallback
- Contact form handled by Netlify Forms, with no backend
- Responsive layout and reduced-motion support
- Downloadable CV

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, static export), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | League Gothic, Hanken Grotesk, Sometype Mono |
| Hosting | Netlify |

## Getting started

Requires Node.js 22 (see `.nvmrc`).

```bash
git clone https://github.com/traffy221/portfolio-traffy.git
cd portfolio-traffy
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and export the static site to `out/` |
| `npm run lint` | Run ESLint |

The site is a static export, so `npm start` does not apply. To check a production build locally, serve `out/` with any static file server, for example `npx serve out`.

## Project structure

```
app/                    Layout, metadata, global styles and the page
src/components/         Header and Footer
src/components/sections Hero, Projects, Services, Journey, Contact
src/components/ui       LivePreview, Tape
src/lib/                Content: projects, experience, education, skills
public/                 CV and project captures
```

To update the site's projects, experience, education or skills, edit the files in `src/lib/`.

## Deployment

Netlify builds and deploys every push to `main`, using the settings in `netlify.toml` (`npm run build`, published from `out/`).

The contact form relies on a hidden HTML form in `app/layout.tsx` that Netlify detects at deploy time. Keep its fields in sync with `src/components/sections/Contact.tsx`.

## Contact

- Email: [daouda.papan@gmail.com](mailto:daouda.papan@gmail.com)
- LinkedIn: [Papa Daouda Ndiaye](https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/)
- GitHub: [@traffy221](https://github.com/traffy221)
