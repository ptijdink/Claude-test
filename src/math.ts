/**
 * Placeholder module that exists only to give the pipeline (lint, typecheck,
 * test, coverage, build) something real to validate. Replace/remove once
 * actual application code lands — see AGENTS.md.
 */

export function add(a: number, b: number): number {
  return a + b;
}

export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}
