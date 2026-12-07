import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  const result = run(sample.input, sample.extra + 'MY_SECRET=secretcontents\n');
  assert.deepEqual(JSON.parse(result).missing, ['API_KEY']);
  assert.ok(!result.includes('secretcontents'));
  assert.throws(() => run(sample.input, 'bad input'), /line 1/);
});
