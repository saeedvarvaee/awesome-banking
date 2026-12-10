import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { fetchLinkResponse, fetchResourceLinkResponse } from './link-audit-http.mjs';

test('retries a failed HEAD with a normal GET rather than a ranged GET', async (t) => {
  const requests = [];
  const server = createServer((request, response) => {
    requests.push({ method: request.method, range: request.headers.range });
    if (request.method === 'HEAD') {
      response.writeHead(404);
      response.end();
      return;
    }
    if (request.headers.range) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end('<!doctype html><title>Available</title>');
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));

  const address = server.address();
  const response = await fetchLinkResponse(`http://127.0.0.1:${address.port}/`);
  assert.equal(response.status, 200);
  await response.body?.cancel();

  assert.deepEqual(requests.map(request => request.method), ['HEAD', 'GET']);
  assert.equal(requests[1].range, undefined);
});


test('retries a rejected ranged GET with a normal GET for resource links', async (t) => {
  const requests = [];
  const server = createServer((request, response) => {
    requests.push({ method: request.method, range: request.headers.range });
    if (request.method === 'HEAD' || request.headers.range) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end('<!doctype html><title>Available resource</title>');
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));

  const address = server.address();
  const response = await fetchResourceLinkResponse(`http://127.0.0.1:${address.port}/`);
  assert.equal(response.status, 200);
  await response.body?.cancel();

  assert.deepEqual(requests.map(request => request.method), ['HEAD', 'GET', 'GET']);
  assert.equal(requests[1].range, 'bytes=0-1023');
  assert.equal(requests[2].range, undefined);
});
