import { describe, expect, it } from 'vitest';
import { add, divide } from '../../src/math.js';

describe('add', () => {
  it('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('handles negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });
});

describe('divide', () => {
  it('divides two numbers', () => {
    expect(divide(6, 3)).toBe(2);
  });

  it('throws on division by zero', () => {
    expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
  });
});
