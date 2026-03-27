/**
 * algorithms.js — Generator-based sorting algorithm implementations
 *
 * Each algorithm is a generator function that yields "actions" the visualizer
 * can interpret to animate the sort. Actions:
 *   { type: 'compare', indices: [i, j] }
 *   { type: 'swap', indices: [i, j] }
 *   { type: 'overwrite', index: i, value: v }
 *   { type: 'sorted', index: i }
 *   { type: 'pivot', index: i }
 */

const SortAlgorithms = (() => {

  // ─── Bubble Sort ──────────────────────────────────────────
  function* bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        yield { type: 'compare', indices: [j, j + 1] };
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          yield { type: 'swap', indices: [j, j + 1] };
          swapped = true;
        }
      }
      yield { type: 'sorted', index: n - i - 1 };
      if (!swapped) {
        for (let k = 0; k < n - i - 1; k++) {
          yield { type: 'sorted', index: k };
        }
        break;
      }
    }
    yield { type: 'sorted', index: 0 };
  }

  // ─── Selection Sort ───────────────────────────────────────
  function* selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        yield { type: 'compare', indices: [minIdx, j] };
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        yield { type: 'swap', indices: [i, minIdx] };
      }
      yield { type: 'sorted', index: i };
    }
    yield { type: 'sorted', index: arr.length - 1 };
  }

  // ─── Merge Sort ───────────────────────────────────────────
  function* mergeSort(arr, start = 0, end = arr.length - 1) {
    if (start >= end) {
      if (start === end) yield { type: 'sorted', index: start };
      return;
    }

    const mid = Math.floor((start + end) / 2);
    yield* mergeSort(arr, start, mid);
    yield* mergeSort(arr, mid + 1, end);
    yield* merge(arr, start, mid, end);
  }

  function* merge(arr, start, mid, end) {
    const left = arr.slice(start, mid + 1);
    const right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      yield { type: 'compare', indices: [start + i, mid + 1 + j] };
      if (left[i] <= right[j]) {
        arr[k] = left[i];
        yield { type: 'overwrite', index: k, value: left[i] };
        i++;
      } else {
        arr[k] = right[j];
        yield { type: 'overwrite', index: k, value: right[j] };
        j++;
      }
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      yield { type: 'overwrite', index: k, value: left[i] };
      i++;
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      yield { type: 'overwrite', index: k, value: right[j] };
      j++;
      k++;
    }

    for (let s = start; s <= end; s++) {
      yield { type: 'sorted', index: s };
    }
  }

  // ─── Quick Sort ───────────────────────────────────────────
  function* quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
      const pivotIdx = yield* partition(arr, low, high);
      yield { type: 'sorted', index: pivotIdx };
      yield* quickSort(arr, low, pivotIdx - 1);
      yield* quickSort(arr, pivotIdx + 1, high);
    } else if (low === high) {
      yield { type: 'sorted', index: low };
    }
  }

  function* partition(arr, low, high) {
    const pivot = arr[high];
    yield { type: 'pivot', index: high };
    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield { type: 'compare', indices: [j, high] };
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          yield { type: 'swap', indices: [i, j] };
        }
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    yield { type: 'swap', indices: [i + 1, high] };
    return i + 1;
  }

  // ─── Public API ───────────────────────────────────────────
  return {
    bubble: bubbleSort,
    selection: selectionSort,
    merge: mergeSort,
    quick: quickSort,
  };

})();
