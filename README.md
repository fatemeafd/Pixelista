# Pixelista

Team portfolio for the Pixelista front-end bootcamp project.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Vitest + Oxlint
- Docker + nginx

## Pages

| Route             | Description    |
| ----------------- | -------------- |
| `/`               | Home           |
| `/team`           | Team members   |
| `/team/:slug`     | Member detail  |
| `/projects`       | Projects list  |
| `/projects/:slug` | Project detail |
| `/blog`           | Blog list      |
| `/blog/:slug`     | Blog post      |
| `*`               | 404            |

## Local development

```bash
npm ci
npm run dev
```

## Docker

Build the production image (Vite build + nginx):

```bash
docker build -t pixelista .
```

Run it on port 8080:

```bash
docker run --rm -p 8080:80 pixelista
```

Open http://localhost:8080 — deep links like `/team/fateme` work via the SPA fallback in `nginx.conf`.
