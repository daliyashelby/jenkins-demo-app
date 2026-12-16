const test = require('node:test');
const assert = require('node:assert');
const { getMessage } = require('./server');

test('backend returns the greeting', () => {
  assert.strictEqual(getMessage(), 'Hello from the backend!');
});
