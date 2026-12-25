# razvicosma.github.io

Source of my portfolio: **[razvicosma.github.io](https://razvicosma.github.io/)**

[![Machine opened to show a glowing violet core](https://razvicosma.github.io/img/monolith.webp)](https://razvicosma.github.io/)

The homepage is a 3D film you scroll through. The other pages are plain HTML and work without JavaScript.

Built with TypeScript, three.js, GSAP and Vite.

## Run

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

The build writes the finished site to the repository root, which GitHub Pages serves. Edit the files in `src/` and `static/`, not the generated ones.

| Path | What it holds |
|---|---|
| `src/data` | Text and facts |
| `src/webgl` | The 3D film |
| `src/seo` | Generator for the static pages |
| `static/ask` | The Ask box: two small models that run in the browser |
| `static` | Files copied as they are |
