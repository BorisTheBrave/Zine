import { cp, mkdir, readFile, rm, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slug } from 'github-slugger';

const SRC = 'src/content/posts';
const PAGED = 'node_modules/pagedjs/dist/paged.polyfill.min.js';

const DEMO_CSP = [
  "default-src 'self' data: blob:",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:",
  "style-src 'self' 'unsafe-inline'",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
].join('; ');

const CSP_META = `<meta http-equiv="Content-Security-Policy" content="${DEMO_CSP}">`;

function withCsp(html) {
  const head = html.match(/<head\b[^>]*>/i);
  if (head) return html.replace(head[0], `${head[0]}\n${CSP_META}`);
  const doctype = html.match(/<!doctype[^>]*>/i);
  if (doctype) return html.replace(doctype[0], `${doctype[0]}\n${CSP_META}`);
  return `${CSP_META}\n${html}`;
}

async function copyAsset(file, dest) {
  await mkdir(dirname(dest), { recursive: true });
  if (/\.html?$/i.test(file)) await writeFile(dest, withCsp(await readFile(file, 'utf8')));
  else await cp(file, dest);
}

async function* files(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) yield* files(p);
    else yield p;
  }
}

function publicPath(rel) {
  return join(...rel.split(sep).map((p, i) => (i < 2 ? slug(p) : p)));
}

async function sync(root, publicDir) {
  const src = resolve(root, SRC);
  const out = join(publicDir, 'content');
  await rm(out, { recursive: true, force: true });
  let n = 0;
  for await (const file of files(src)) {
    if (file.endsWith('.md')) continue;
    await copyAsset(file, join(out, publicPath(relative(src, file))));
    n++;
  }
  await cp(resolve(root, PAGED), join(publicDir, 'vendor', 'paged.polyfill.min.js'));
  return n;
}

function demoFrames(assetsUrl) {
  return {
    name: 'content-assets:demo-frames',
    enforce: 'post',
    configureServer: (server) => () => {
      // Must sit ahead of Astro's Sec-Fetch check, which 403s whatever a sandboxed demo frame requests.
      server.middlewares.stack.unshift({
        route: '',
        handle: (req, res, next) => {
          if (req.url?.startsWith(assetsUrl)) {
            delete req.headers['sec-fetch-site'];
            res.setHeader('Access-Control-Allow-Origin', '*');
          }
          next();
        },
      });
    },
  };
}

export default function contentAssets() {
  let root;
  let publicDir;
  return {
    name: 'content-assets',
    hooks: {
      'astro:config:setup': async ({ config, logger, updateConfig }) => {
        root = fileURLToPath(config.root);
        publicDir = fileURLToPath(config.publicDir);
        updateConfig({ vite: { plugins: [demoFrames(`${config.base.replace(/\/$/, '')}/content/`)] } });
        const n = await sync(root, publicDir);
        logger.info(`copied ${n} post assets and Paged.js into public/`);
      },
      'astro:server:setup': ({ server, logger }) => {
        const src = resolve(root, SRC);
        server.watcher.add(src);
        const onChange = async (file) => {
          if (!file.startsWith(src) || file.endsWith('.md')) return;
          await sync(root, publicDir);
          logger.info(`re-synced post assets (${relative(src, file)})`);
        };
        server.watcher.on('add', onChange);
        server.watcher.on('change', onChange);
        server.watcher.on('unlink', onChange);
      },
    },
  };
}
