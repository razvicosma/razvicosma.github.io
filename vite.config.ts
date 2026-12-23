import { defineConfig, type Plugin } from 'vite';
import { generatedFiles, homeJsonLd, homeSummary, siteNav } from './src/seo/generate';

/** Emits the static pages, sitemap.xml and llms.txt, and fills the homepage placeholders. */
function staticPages(): Plugin {
  return {
    name: 'static-pages',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        const parts: Record<string, string> = {
          '<!--JSON-LD-->': `<script type="application/ld+json">${homeJsonLd()}</script>`,
          '<!--NAV-->': siteNav('/'),
          '<!--SUMMARY-->': homeSummary(),
        };
        return Object.entries(parts).reduce((out, [placeholder, content]) => {
          if (!out.includes(placeholder)) throw new Error(`${placeholder} missing in index.html`);
          return out.replace(placeholder, () => content);
        }, html);
      },
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(generatedFiles())) {
        this.emitFile({ type: 'asset', fileName, source });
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
