const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const { greet } = require('../src/index');

test('greets the world by default', () => {
  assert.equal(greet(), 'Hello, world!');
});

test('greets the supplied name', () => {
  assert.equal(greet('GitHub Actions'), 'Hello, GitHub Actions!');
});

test('prints a greeting when run as an application', () => {
  const result = spawnSync(
    process.execPath,
    [path.join(__dirname, '..', 'src', 'index.js'), 'GitHub Actions'],
    { encoding: 'utf8' }
  );

  assert.ifError(result.error);
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout.trim(), 'Hello, GitHub Actions!');
});
