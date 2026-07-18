import assert from 'assert';
import { ALGORITHMS } from '../src/algorithms/sortingAlgorithms.js';

function runToCompletion(generatorFn, input) {
  let lastArray = [...input];
  for (const step of generatorFn(input)) {
    lastArray = step.array;
  }
  return lastArray;
}

function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) return false;
  }
  return true;
}

const testCases = [
  [5, 3, 8, 1, 9, 2],
  [1],
  [],
  [2, 2, 2, 2],
  [9, 8, 7, 6, 5, 4, 3, 2, 1],
  [1, 2, 3, 4, 5],
  [-3, 5, -1, 0, 2],
];

let passed = 0;
let failed = 0;

for (const [key, algo] of Object.entries(ALGORITHMS)) {
  for (const input of testCases) {
    const result = runToCompletion(algo.fn, input);
    const expected = [...input].sort((a, b) => a - b);

    try {
      assert.deepStrictEqual(result, expected);
      assert.strictEqual(isSorted(result), true);
      passed++;
    } catch (err) {
      failed++;
      console.error(
        `✗ ${algo.label} failed on input [${input}] -> got [${result}], expected [${expected}]`
      );
    }
  }
  console.log(`✓ ${algo.label}: all ${testCases.length} test cases passed`);
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
