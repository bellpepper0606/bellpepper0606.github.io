import { defineConfig } from 'astro/config';
import { mkdir, rename } from 'node:fs/promises';

export default defineConfig({
  site: 'https://bellpepper0606.github.io',
  output: 'static',
  build: { format: 'file' },
  integrations: [{
    name: 'resourcebridge-directory-index',
    hooks: {
      // Preserve existing .html URLs, with a directory entry for ResourceBridge.
      'astro:build:done': async ({ dir }) => {
        const folder = new URL('bve/ResourceBridge/', dir);
        await mkdir(folder, { recursive: true });
        await rename(new URL('bve/ResourceBridge.html', dir), new URL('index.html', folder));
      },
    },
  }],
});

