
import test from 'node:test';
import assert from 'node:assert/strict';
import quickselect from './index.js';

test('selection', () => {
    const arr = [65, 28, 59, 33, 21, 56, 22, 95, 50, 12, 90, 53, 28, 77, 39];
    quickselect(arr, 8);
    assert.deepEqual(arr, [39, 28, 28, 33, 21, 12, 22, 50, 53, 56, 59, 65, 90, 77, 95]);
});

test('invalid indices leave the array unchanged', () => {
    for (const args of [
        [-1], [4], [1.5], [NaN],
        [0, 1, 3], [3, 0, 2],
        [2, -1, 3], [2, 0, 4], [2, 0.5, 3], [2, 0, 2.5]
    ]) {
        const arr = [4, 3, 2, 1];
        quickselect(arr, ...args);
        assert.deepEqual(arr, [4, 3, 2, 1]);
    }
});

test('selection includes both ends of a subrange', () => {
    for (const k of [1, 3]) {
        const arr = [9, 3, 1, 2, 0];
        quickselect(arr, k, 1, 3);
        assert.equal(arr[k], k);
        assert.equal(arr[0], 9);
        assert.equal(arr[4], 0);
    }
});
