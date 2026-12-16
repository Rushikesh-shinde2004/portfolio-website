# Rushikesh Shinde — Portfolio

Live site: https://rushikesh-shinde-portfolio-2609.freebuff.site

An AMOLED-black developer portfolio: a WebGL globe behind the hero copy, glass
panels, scroll-triggered motion, a filterable technical-skills grid, four
documented case studies at `/work/:slug`, and a contact form that opens the
visitor's email app with the message filled in.

There is no database. All pages are static, built at deploy time and served
from Cloudflare's edge. The only server code is a small Worker that adds
security headers and answers `/api/health`. The contact form builds a
`mailto:` link in the browser, so no message data is sent to or stored on
this site.

## About this project

**Why.** Recruiters and hiring teams need one clear place to see what
Rushikesh Shinde builds, which tools he uses and how to reach him. This site
brings his cloud and DevOps projects, case studies, skills and résumé together
as a working example of his work, not just a list of claims.

**When.** The first version was hand-written in HTML, CSS and JavaScript with a
PHP contact form. This React and TypeScript version was built in December 2026:
the first project commit is dated 8 December 2026, and the finished site was
deployed on 16 December 2026.

**How.** React 19, TypeScript, Vite and Tailwind CSS build the pages. Motion
runs the page animations, and Three.js and React Three Fiber draw the WebGL
globe. All content lives in `src/data/site.ts`. A Python script audits that file
before every build. A Cloudflare Worker serves the static files and adds
security headers. Freebuff's AI coding agent (Codebuff) helped write and review
the code. Rushikesh Shinde set the requirements, checked each change and owns
the project.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173 (bound to 0.0.0.0)
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

`bun run typecheck` and `bun test tests` cover types, the health endpoint,
the security headers, the Content Security Policy hashes and the Python audit.

## Where Python is used

`scripts/site_audit.py` (Python 3, standard library only) runs before every
build. It reads `src/data/site.ts`, checks that every project, skill,
certification and file is complete (96 checks, including thumbnail and résumé
files on disk, unique slugs and https links), fails the build on any problem,
and writes the counts shown on the home page to `src/data/metrics.json`.

```sh
bun run audit                         # audit and refresh metrics.json
python3 scripts/site_audit.py --check # fail if metrics.json is stale
```

## Edit the content

- `src/data/site.ts` is the whole site: hero copy, skills, projects, case
  studies, certifications, education, languages and contact details.
- `src/app/pages/Home.tsx` is the page; `src/app/pages/Work.tsx` is the
  case-study template.
- `src/app/components/HeroScene.tsx` is the 3D hero, `PipelineSvg.tsx` its
  static fallback.
- `src/app/components/effects.tsx` holds the intro, cursor glow, particle field
  and magnetic buttons.
- `src/styles.css` holds the tokens (black `#000000`, violet `#8b5cf6`, blue
  `#38bdf8`, silver `#cfd3dc`).
- `src/worker/index.ts` is the Hono worker serving `/api/health`, the built
  assets and the security headers (CSP, HSTS, nosniff, frame deny). If you
  change the inline scripts in `index.html`, update the hashes in the worker
  (the test will tell you if they drift).

## Résumé

`public/rushikesh-shinde-resume.pdf` is generated from the same facts as the
site. Regenerate it after content changes with:

```sh
bun run resume     # scripts/make-resume.mjs, no dependencies
```

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy
`dist` with the `sites_deploy` tool; `dist/client` is uploaded as static
assets and `dist/portfolio/index.js` runs as the Worker.

- Production: https://rushikesh-shinde-portfolio-2609.freebuff.site
- Preview: https://rushikesh-shinde-portfolio-v0ugt3-preview.freebuff.site
