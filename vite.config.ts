import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

/** Correct the fixed-layer position of Grayling's suggestion chips while the visual viewport pans. */
function graylingChipViewport(): Plugin {
  return {
    name: 'hydor-grayling-chip-viewport',
    enforce: 'pre',
    // Vite's development optimizer would prebundle the unpatched code before this hook sees it.
    config: () => ({ optimizeDeps: { exclude: ['grayling'] } }),
    transform(code, id) {
      if (!id.split('?', 1)[0].endsWith('/grayling/dist/web/dom.js')) return;
      const placement = '    let top = a.top - r.height - GAP;';
      if (!code.includes(placement)) this.error('Review the Grayling chip viewport patch for this version of Grayling.');
      // WebKit can report client rects relative to the panned visual viewport while fixed CSS insets use the layout
      // viewport. Measure the difference on the chip itself. Do this after testing the anchor against its editor's clip,
      // which is also measured in client coordinates, and before fitting the chip to the visible area.
      return code.replace(placement, [
        '    const offsetX = Number.parseFloat(el.style.left) - r.left;',
        '    const offsetY = Number.parseFloat(el.style.top) - r.top;',
        '    a = { left: a.left + offsetX, top: a.top + offsetY, bottom: a.bottom + offsetY };',
        placement,
      ].join('\n'));
    },
  };
}

/**
 * The app's own files (features/layout/Shell, loaded apart so that the sign-in screens need little), named in the page
 * so the browser fetches them beside its first file rather than after it has run: low in priority, so a sign-in screen
 * comes first.
 */
function preloadShell(): Plugin {
  return {
    name: 'hydor-preload-shell',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const chunks = Object.values(ctx.bundle ?? {}).filter((c) => c.type === 'chunk');
        const shell = chunks.find((c) => c.facadeModuleId?.endsWith('/features/layout/Shell.tsx'));
        if (!shell) return html;
        const byName = new Map(chunks.map((c) => [c.fileName, c]));
        const files = new Set<string>();
        const add = (f: string) => {
          if (files.has(f) || html.includes(`/${f}"`)) return;
          files.add(f);
          for (const i of byName.get(f)?.imports ?? []) add(i);
        };
        add(shell.fileName);
        return { html, tags: [...files].map((f) => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: '', fetchpriority: 'low', href: `/${f}` }, injectTo: 'head' as const })) };
      },
    },
  };
}

/**
 * For the updater (server/updates.ts), which runs the build with HYDOR_BUILD_PROGRESS=1 to show how far it has got:
 * one line on stdout for every 100 modules read ("hydor-build-progress 300"), one when all are read ("hydor-build-progress
 * done 1250") and one when the files are written ("hydor-build-progress written"). Off otherwise.
 */
function buildProgress(): Plugin {
  const seen = new Set<string>();
  const say = (s: string) => void process.stdout.write(`hydor-build-progress ${s}\n`);
  return {
    name: 'hydor-build-progress',
    apply: 'build',
    moduleParsed(info) {
      if (seen.has(info.id)) return;
      seen.add(info.id);
      if (seen.size % 100 === 0) say(String(seen.size));
    },
    buildEnd() {
      say(`done ${seen.size}`);
    },
    closeBundle() {
      say('written');
    },
  };
}

export default defineConfig({
  root: 'web',
  plugins: [react(), tailwindcss(), graylingChipViewport(), preloadShell(), ...(process.env.HYDOR_BUILD_PROGRESS === '1' ? [buildProgress()] : [])],
  resolve: { alias: { '@shared': fileURLToPath(new URL('./shared', import.meta.url)) } },
  build: {
    outDir: '../dist/web',
    // Keep old chunks for running development tabs; a standalone candidate gets only its current build.
    emptyOutDir: process.env.HYDOR_FRESH_WEB_BUILD === '1',
    chunkSizeWarningLimit: 1500,
    target: 'es2022',
    rolldownOptions: {
      output: {
        // What the first screen needs from libraries comes in two files of its own: the icons (each was a file of a few
        // hundred bytes, some 150 of them on every first load) and the rest, which change far less often than the app's
        // own code, so a new version leaves them in the browser's cache.
        codeSplitting: {
          groups: [
            { name: 'icons', test: /node_modules[\\/]lucide-react[\\/]/, tags: ['$initial'], priority: 20 },
            { name: 'vendor', test: /node_modules[\\/]/, tags: ['$initial'], priority: 10 },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8790',
      '/ws': { target: 'ws://127.0.0.1:8790', ws: true },
    },
  },
});
