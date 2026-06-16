import { mkdir, writeFile, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/static', { recursive: true });
await mkdir('dist/functions/api_hello', { recursive: true });

const stamp = new Date().toISOString();
await writeFile('dist/static/index.html', `<!doctype html><html><body><main><h1>Build worker smoke</h1><p data-fixture="build-worker">${stamp}</p></main></body></html>\n`);
await writeFile('dist/functions/api_hello/index.js', `export default { async fetch() { return new Response(JSON.stringify({ ok: true, fixture: 'build-worker', stamp: ${JSON.stringify(stamp)} }), { headers: { 'content-type': 'application/json' } }); } };\n`);
await writeFile('dist/manifest.json', JSON.stringify({
  timestamp: stamp,
  pages: [
    {
      filePath: 'src/pages/index.tsx',
      urlPattern: '/',
      mode: 'static',
      hasGetServerData: false,
      config: { file: 'static/index.html' }
    }
  ],
  api: [
    {
      filePath: 'src/api/hello.ts',
      urlPattern: '/api/hello',
      methods: ['GET'],
      kind: 'serverless',
      config: { entrypoint: 'functions/api_hello/index.js' }
    }
  ]
}, null, 2));
