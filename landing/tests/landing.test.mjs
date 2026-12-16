import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';

test('the built landing page serves its heading, metadata, and favicon assets', async (t) => {
  const root = new URL('../dist/', import.meta.url);
  const files = new Map(await Promise.all([
    ['/', 'index.html', 'text/html; charset=utf-8'],
    ['/favicon.svg', 'favicon.svg', 'image/svg+xml'],
    ['/favicon.ico', 'favicon.ico', 'image/x-icon'],
  ].map(async ([url, name, mime]) => [url, { body: await readFile(new URL(name, root)), mime }])));
  const server = createServer((req, res) => {
    const file = files.get(req.url);
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': file.mime }).end(file.body);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  const body = await response.text();
  for (const required of [
    /<html lang="en">/, /<meta charset="utf-8"/i, /name="viewport" content="width=device-width"/,
    /name="generator" content="Astro v[^"]+"/, /<title>Astro<\/title>/, /<h1>Astro<\/h1>/,
  ]) assert.match(body, required);
  for (const asset of ['/favicon.svg', '/favicon.ico']) {
    assert.ok(body.includes('href="' + asset + '"'));
    const icon = await fetch(origin + asset);
    assert.equal(icon.status, 200);
    assert.ok((await icon.arrayBuffer()).byteLength > 0);
  }
});
