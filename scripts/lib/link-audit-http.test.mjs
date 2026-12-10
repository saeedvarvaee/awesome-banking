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


test('confirms a 404 with a second normal GET before declaring a Markdown link broken', async () => {
  const statuses = [404, 404, 200];
  const methods = [];
  const response = await fetchLinkResponse('https://example.test/resource', {
    fetchImpl: async (_url, options) => {
      methods.push(options.method);
      return new Response(null, { status: statuses.shift() });
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(methods, ['HEAD', 'GET', 'GET']);
  await response.body?.cancel();
});

test('retains a confirmed 404 after the final verification request', async () => {
  const statuses = [404, 404, 404];
  const methods = [];
  const response = await fetchLinkResponse('https://example.test/missing', {
    fetchImpl: async (_url, options) => {
      methods.push(options.method);
      return new Response(null, { status: statuses.shift() });
    },
  });

  assert.equal(response.status, 404);
  assert.deepEqual(methods, ['HEAD', 'GET', 'GET']);
  await response.body?.cancel();
});
