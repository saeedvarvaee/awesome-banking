import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { fetchLinkResponse, fetchResourceLinkResponse } from './link-audit-http.mjs';

async function localServer(t, handler) {
  const server = createServer(handler);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())));
  return 'http://127.0.0.1:' + server.address().port + '/';
}

test('retries a rejected HEAD with a normal GET rather than a ranged GET', async (t) => {
  const requests = [];
  const url = await localServer(t, (request, response) => {
    requests.push({ method: request.method, range: request.headers.range });
    if (request.method === 'HEAD') { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end('<!doctype html><title>Available</title>');
  });
  const response = await fetchLinkResponse(url);
  assert.equal(response.status, 200);
  await response.body?.cancel();
  assert.deepEqual(requests.map(request => request.method), ['HEAD', 'GET']);
});

test('retries a rejected ranged GET with a normal GET for resource links', async (t) => {
  const requests = [];
  const url = await localServer(t, (request, response) => {
    requests.push({ method: request.method, range: request.headers.range });
    if (request.method === 'HEAD' || request.headers.range) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end('<!doctype html><title>Available resource</title>');
  });
  const response = await fetchResourceLinkResponse(url);
  assert.equal(response.status, 200);
  await response.body?.cancel();
  assert.deepEqual(requests.map(request => request.method), ['HEAD', 'GET', 'GET']);
  assert.equal(requests[1].range, 'bytes=0-1023');
  assert.equal(requests[2].range, undefined);
});

test('does not classify a transient first 404 as broken when independent GET confirms availability', async (t) => {
  let calls = 0;
  const url = await localServer(t, (request, response) => {
    calls += 1;
    if (calls <= 2) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { 'content-type': 'text/html' });
    response.end('available');
  });
  const response = await fetchLinkResponse(url);
  assert.equal(response.status, 200);
  assert.ok(calls >= 3);
  await response.body?.cancel();
});

test('returns 404 only after two independent GET confirmations agree', async (t) => {
  let calls = 0;
  const url = await localServer(t, (request, response) => {
    calls += 1;
    response.writeHead(404);
    response.end();
  });
  const response = await fetchLinkResponse(url);
  assert.equal(response.status, 404);
  assert.equal(calls, 4); // HEAD, fallback GET, and two independent confirmation GETs.
  await response.body?.cancel();
});
