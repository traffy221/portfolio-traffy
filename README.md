# Papa Daouda NDIAYE — Portfolio

Personal portfolio of a freelance full-stack developer based in Thiès, Senegal.

**Live site:** https://traffy-portfolio.netlify.app

The site itself is in French. It is fully static: a home page covering selected projects, services, background and contact, plus a case study page for some of the projects.

## Features

- A 3D *car rapide*, the painted Senegalese minibus, that drives from project to project as you scroll
- The trip lasts a full day, from sunset to sunset: sky, sun, moon and scenery follow the hour, with each project shown on a roadside billboard
- Case study pages (need, work done, screenshots, results), each in the light of its project's stop
- Live client sites that open in a dialog on large screens
- Static captures when WebGL is unavailable
- Share images rendered from the real 3D scene, for the home page and each case study
- Per-page metadata, sitemap and robots.txt
- Contact form handled by Netlify Forms, with no backend
- Responsive layout and reduced-motion support
- Downloadable CV

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, static export), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| 3D | Three.js (procedural models, no external 3D assets) |
| Icons | Lucide React |
| Fonts | Shrikhand, Cabin |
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
| `npm run captures` | Retake the project screenshots (needs Chrome and Node.js 22.18+) |
| `npm run partage` | Regenerate the share images from the built site in `out/` (same requirements) |

The site is a static export, so `npm start` does not apply. To check a production build locally, serve `out/` with any static file server, for example `npx serve out`.

## Project structure

```
app/                    Layout, metadata, global styles, home page, sitemap and robots
app/projets/[slug]/     Case study pages
src/components/         Header and Footer
src/components/sections Hero, Projects, Services, Journey, Contact
src/components/project  Billboard used on the case study pages
src/components/scene    3D backdrop, driven by scroll
src/components/ui       Buttons, live site dialog, painted motifs
src/lib/scene/          Bus, painted textures and world
src/lib/journey-stops.ts Hour, light and colours of each stop
src/lib/site.ts         Public address of the site
src/lib/                Content: projects, case studies, experience, education, skills
scripts/                Project screenshots and share images
public/                 CV, project captures and share images
```

To update the site's projects, experience, education or skills, edit the files in `src/lib/`.

To add a case study, add an entry to `src/lib/case-studies.ts` with the `slug` of an existing project that has a live site. Its page, its "Voir le projet" button and its sitemap entry follow from it. Then run `npm run captures` for its screenshots and regenerate the share images.

To change the domain name, edit `src/lib/site.ts`, then update the live site link at the top of this file.

## Project screenshots

The `captures.yml` GitHub Actions workflow retakes the screenshots every day and commits only the ones that visibly changed, which triggers a Netlify deploy. It can also be run by hand from the Actions tab. If a site is down, its previous image is kept. The list of pages to capture comes from `src/lib/projects-data.ts` and `src/lib/case-studies.ts`.

## Share images

The images shown when a link is shared live in `public/images/share/`. They are not updated automatically. After a change to the 3D scene, a project title or a home page screenshot, regenerate them from a fresh build:

```bash
npm run build
npm run partage
```

Then commit the images: the next build includes them.

## Deployment

Netlify builds and deploys every push to `main`, using the settings in `netlify.toml` (`npm run build`, published from `out/`).

The contact form relies on a hidden HTML form in `app/layout.tsx` that Netlify detects at deploy time. Keep its fields in sync with `src/components/sections/Contact.tsx`.

## Contact

- Email: [daouda.papan@gmail.com](mailto:daouda.papan@gmail.com)
- LinkedIn: [Papa Daouda Ndiaye](https://www.linkedin.com/in/papa-daouda-ndiaye-43711b208/)
- GitHub: [@traffy221](https://github.com/traffy221)
