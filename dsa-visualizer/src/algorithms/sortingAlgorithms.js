/**
 * Each algorithm is implemented as a JS generator function. Instead of just
 * returning the final sorted array, it `yield`s a snapshot after every
 * meaningful operation (comparison / swap). The UI layer drives the
 * animation by pulling one step at a time from the generator — the
 * algorithm logic itself has no knowledge of React or timing.
 *
 * Each yielded step has the shape:
 *   {
 *     array: number[],       // current state of the array
 *     comparing: [i, j] | [], // indices currently being compared
 *     swapped: boolean,       // whether this step performed a swap
 *     sortedIndices: number[] // indices confirmed to be in final position
 *   }
 */

function snapshot(array, comparing = [], swapped = false, sortedIndices = []) {
  return { array: [...array], comparing, swapped, sortedIndices };
}

export function* bubbleSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let swappedInPass = false;
    for (let j = 0; j < n - i - 1; j++) {
      yield snapshot(arr, [j, j + 1], false, sorted);
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swappedInPass = true;
        yield snapshot(arr, [j, j + 1], true, sorted);
      }
    }
    sorted.unshift(n - i - 1);
    if (!swappedInPass) break;
  }
  for (let i = 0; i < n; i++) if (!sorted.includes(i)) sorted.push(i);
  yield snapshot(arr, [], false, sorted);
}

export function* selectionSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield snapshot(arr, [minIdx, j], false, sorted);
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      yield snapshot(arr, [i, minIdx], true, sorted);
    }
    sorted.push(i);
  }
  sorted.push(n - 1);
  yield snapshot(arr, [], false, sorted);
}

export function* insertionSort(input) {
  const arr = [...input];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      yield snapshot(arr, [j, j + 1], false, Array.from({ length: i }, (_, k) => k));
      arr[j + 1] = arr[j];
      j--;
      yield snapshot(arr, [j + 1, j + 2], true, Array.from({ length: i }, (_, k) => k));
    }
    arr[j + 1] = key;
  }
  yield snapshot(arr, [], false, Array.from({ length: n }, (_, k) => k));
}

export function* mergeSort(input) {
  const arr = [...input];
  const n = arr.length;

  function* sort(lo, hi) {
    if (hi - lo <= 1) return;
    const mid = Math.floor((lo + hi) / 2);
    yield* sort(lo, mid);
    yield* sort(mid, hi);

    const left = arr.slice(lo, mid);
    const right = arr.slice(mid, hi);
    let i = 0, j = 0, k = lo;

    while (i < left.length && j < right.length) {
      yield snapshot(arr, [lo + i, mid + j]);
      if (left[i] <= right[j]) {
        arr[k++] = left[i++];
      } else {
        arr[k++] = right[j++];
      }
      yield snapshot(arr, [k - 1, k - 1], true);
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
    yield snapshot(arr, []);
  }

  yield* sort(0, n);
  yield snapshot(arr, [], false, Array.from({ length: n }, (_, k) => k));
}

export function* quickSort(input) {
  const arr = [...input];
  const n = arr.length;

  function* partition(lo, hi) {
    const pivot = arr[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      yield snapshot(arr, [j, hi]);
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        yield snapshot(arr, [i, j], true);
      }
    }
    [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
    yield snapshot(arr, [i + 1, hi], true);
    return i + 1;
  }

  function* sort(lo, hi) {
    if (lo < hi) {
      const p = yield* partition(lo, hi);
      yield* sort(lo, p - 1);
      yield* sort(p + 1, hi);
    }
  }

  yield* sort(0, n - 1);
  yield snapshot(arr, [], false, Array.from({ length: n }, (_, k) => k));
}

export const ALGORITHMS = {
  bubble: {
    label: 'Bubble Sort',
    fn: bubbleSort,
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  selection: {
    label: 'Selection Sort',
    fn: selectionSort,
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  insertion: {
    label: 'Insertion Sort',
    fn: insertionSort,
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  merge: {
    label: 'Merge Sort',
    fn: mergeSort,
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
  },
  quick: {
    label: 'Quick Sort',
    fn: quickSort,
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
  },
};
