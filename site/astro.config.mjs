import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@tailwindcss/vite';
import { loadCatalog } from './src/lib/catalog.ts';

// `virtual:catalog` is the whole dictionary as one JavaScript module. Every page imports it, so the browser
// downloads it once and caches it, and the pages themselves stay small.
function catalogModule() {
  const id = 'virtual:catalog';
  const resolved = '\0' + id;
  const repo = resolve(process.cwd(), '..');
  const sources = ['dictionary', 'collections', 'patterns', 'site/src/content'].map(dir => resolve(repo, dir));
  return {
    name: 'vibe-words-catalog',
    resolveId: source => (source === id ? resolved : undefined),
    load: source => (source === resolved ? `export default ${JSON.stringify(loadCatalog())}` : undefined),
    // In dev, an edited entry reloads the page with the new catalog.
    configureServer(server) {
      server.watcher.add(sources);
      server.watcher.on('change', file => {
        if (!sources.some(dir => file.startsWith(dir))) return;
        const module = server.moduleGraph.getModuleById(resolved);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}

export default defineConfig({
  site: 'https://vibe-words.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [react()],
  vite: { plugins: [tailwind(), catalogModule()] },
});
