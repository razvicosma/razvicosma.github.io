import { defineConfig, type Plugin } from 'vite';
import { generatedFiles, homeJsonLd } from './src/seo/generate';

/** Emits the static pages, sitemap.xml and llms.txt, and injects the homepage JSON-LD. */
function staticPages(): Plugin {
  return {
    name: 'static-pages',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        if (!html.includes('<!--JSON-LD-->')) throw new Error('JSON-LD placeholder missing');
        return html.replace(
          '<!--JSON-LD-->',
          () => `<script type="application/ld+json">${homeJsonLd()}</script>`,
        );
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
