import { describe, expect, it } from 'vitest';
import { add, divide } from '../../src/index.js';

// Example of an integration-layer test: it exercises the public entry point
// (src/index.ts) rather than an individual unit in isolation. Replace with
// real integration tests (e.g. across modules, I/O boundaries) as the
// application grows.
describe('public entry point', () => {
  it('re-exports the expected functions', () => {
    expect(add(1, 1)).toBe(2);
    expect(divide(4, 2)).toBe(2);
  });
});
