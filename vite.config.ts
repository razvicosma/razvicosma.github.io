import { heroOverlayHtml } from './src/ui/renderFilmOverlays';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { generatedFiles, homeJsonLd, homeSummary, siteNav } from './src/seo/generate';

/** Content hash in the URL, so a browser never pairs new pages with an old cached stylesheet. */
const versionCss = (html: string): string => {
  const hash = createHash('sha256').update(readFileSync('static/page.css')).digest('hex').slice(0, 8);
  return html.replace('href="/page.css"', `href="/page.css?v=${hash}"`);
};

/** Emits the static pages, sitemap.xml and llms.txt, and fills the homepage placeholders. */
function staticPages(): Plugin {
  return {
    name: 'static-pages',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        const parts: Record<string, string> = {
          '<!--JSON-LD-->': `<script type="application/ld+json">${homeJsonLd()}</script>`,
          '<!--HERO-->': heroOverlayHtml(),
          '<!--NAV-->': siteNav('/'),
          '<!--SUMMARY-->': homeSummary(),
        };
        return Object.entries(parts).reduce((out, [placeholder, content]) => {
          if (!out.includes(placeholder)) throw new Error(`${placeholder} missing in index.html`);
          return out.replace(placeholder, () => content);
        }, html);
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? '').split('?')[0].slice(1);
        const file = path.endsWith('/') ? `${path}index.html` : path;
        const source = generatedFiles()[file];
        if (!source) return next();
        const type = { html: 'text/html', xml: 'text/xml' }[file.split('.').pop() ?? ''] ?? 'text/plain';
        res.setHeader('Content-Type', `${type}; charset=utf-8`);
        res.end(source);
      });
    },
    writeBundle(options) {
      const home = `${options.dir}/index.html`;
      writeFileSync(home, versionCss(readFileSync(home, 'utf8')).replace('href="./page.css"', () => versionCss('href="/page.css"')));
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(generatedFiles())) {
        this.emitFile({ type: 'asset', fileName, source: versionCss(source) });
      }
    },
  };
}

export default defineConfig({
  root: 'src',
  publicDir: '../static',
  base: './',
  plugins: [staticPages()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-three': ['three'],
          'vendor-gsap': ['gsap'],
        },
      },
    },
  },
});
