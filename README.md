# anasbinrashid-portfolio

Personal portfolio of **Anas Bin Rashid**, Software Engineer (AI/ML · Cloud & DevOps).

**Live:** https://anasbinrashid.github.io/anasbinrashid-portfolio/

Built with Next.js 16 (static export), React 19, Tailwind CSS v4 and TypeScript, and deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

## Editing content

All text on the site — profile, experience, projects, skills, education, honors and certifications — lives in
[`lib/data.ts`](lib/data.ts). Components only render that data, so most updates are a one-file change.

The downloadable resume is [`public/Anas-Bin-Rashid-Resume.pdf`](public/Anas-Bin-Rashid-Resume.pdf); replace the file to
update it.

## Development

```bash
npm install
npm run dev        # http://localhost:3000/anasbinrashid-portfolio
npm run lint
npm run typecheck
npm run build      # static site in ./out
```

The site is served under the `/anasbinrashid-portfolio` base path (see [`next.config.mjs`](next.config.mjs)). Use
`asset("/file.ext")` from `lib/data.ts` for plain links to files in `public/` so they get the prefix.
