import { mkdir, writeFile, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/static', { recursive: true });
await mkdir('dist/functions/api_hello', { recursive: true });

const stamp = new Date().toISOString();
await writeFile('dist/static/index.html', `<!doctype html><html><body><main><h1>Build worker smoke</h1><p data-fixture="build-worker">${stamp}</p></main></body></html>\n`);
await writeFile('dist/functions/api_hello/index.js', `export default { async fetch() { return new Response(JSON.stringify({ ok: true, fixture: 'build-worker', stamp: ${JSON.stringify(stamp)} }), { headers: { 'content-type': 'application/json' } }); } };\n`);
await writeFile('dist/manifest.json', JSON.stringify({
  version: 1,
  project: { framework: 'vura', adapter: 'build-worker-smoke' },
  pages: [
    { path: '/', mode: 'static', file: 'static/index.html' }
  ],
  api: [
    { urlPattern: '/api/hello', kind: 'serverless', entrypoint: 'functions/api_hello/index.js' }
  ],
  assets: []
}, null, 2));
