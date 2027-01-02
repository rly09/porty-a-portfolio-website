# Roshan Lal Yogi's portfolio

The code behind [roshanlalyogi.dev](https://roshanlalyogi.dev): my projects, skills, work history and blog.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion, and hosted on Vercel.

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. Before pushing, run `npm run lint` and `npm run build`.

## Where things are

| Path | Contents |
|---|---|
| `app/projects/page.tsx` | The project list |
| `app/skills/page.tsx` | Skills and the projects that use them |
| `app/journey` | Work history |
| `data/posts` | Blog posts, one JSON file each |
| `components` | Shared parts, including the home page showcase |
| `public/assets` | Images |

Project titles on the skills page must match the ones on the projects page, because the links depend on them.

## The blog

A GitHub Action runs `scripts/generate_daily_blog.py` every day. It writes a post with an AI model through OpenRouter and commits it to `data/posts`. It needs an `OPENROUTER_API_KEY` secret in the repository settings.
