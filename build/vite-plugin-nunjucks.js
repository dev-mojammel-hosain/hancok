import path from 'node:path';
import nunjucks from 'nunjucks';

/**
 * Renders HTML entry files through Nunjucks before Vite parses them.
 *
 * Vite only treats `.html` files as entries, so `src/index.html` can use
 * `{% extends %}`, `{% include %}`, and `{% block %}`. The layout and every
 * section partial stay isolated under `src/` while Vite still handles the
 * module graph, HMR, and the production build.
 */
export default function nunjucksHtml(options = {}) {
  const { root, data = {} } = options;

  if (!root) {
    throw new Error('[hancok:nunjucks] A template root directory is required.');
  }

  let env;
  let isBuild = false;

  return {
    name: 'hancok:nunjucks-html',
    enforce: 'pre',

    configResolved(config) {
      isBuild = config.command === 'build';

      env = new nunjucks.Environment(
        new nunjucks.FileSystemLoader(root, {
          noCache: !isBuild,
          watch: false,
        }),
        {
          autoescape: true,
          trimBlocks: true,
          lstripBlocks: true,
          throwOnUndefined: false,
        },
      );

      env.addFilter('json', (value) => JSON.stringify(value));
      env.addFilter('classes', (...values) => values.filter(Boolean).join(' '));
    },

    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const filename = context.filename ?? '';

        // Only render actual HTML entry files.
        if (filename && !filename.endsWith('.html')) {
          return html;
        }

        try {
          return env.renderString(html, {
            ...data,
            page: {
              url: context.path,
              filename,
            },
          });
        } catch (error) {
          this.error(
            `[hancok:nunjucks] Failed to render ${filename || 'HTML entry'}: ${error.message}`,
          );
        }

        return html;
      },
    },

    handleHotUpdate({ file, server }) {
      // Nunjucks partials are outside Vite's module graph. A full reload keeps
      // layout and section edits honest without stale markup.
      if (path.extname(file) !== '.njk') {
        return;
      }

      server.ws.send({ type: 'full-reload', path: '*' });
      return [];
    },
  };
}
