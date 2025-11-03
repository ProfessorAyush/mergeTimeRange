const { mergeTimeRanges } = require('./mergeTimeRanges');

console.log('=== Testing mergeTimeRanges ===\n');

// Example 1
console.log('Example 1:');
const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold1 = 200;
console.log('Input:', JSON.stringify(ranges1));
console.log('Threshold:', threshold1);
const result1 = mergeTimeRanges(ranges1, threshold1);
console.log('Output:', JSON.stringify(result1, null, 2));
console.log('Expected: [[1000,2000],[2500,4100],[8000,9500]]');
console.log('Match:', JSON.stringify(result1) === JSON.stringify([[1000,2000],[2500,4100],[8000,9500]]) ? '✓' : '✗');
console.log();

// Example 2
console.log('Example 2:');
const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold2 = 4;
console.log('Input:', JSON.stringify(ranges2));
console.log('Threshold:', threshold2);
const result2 = mergeTimeRanges(ranges2, threshold2);
console.log('Output:', JSON.stringify(result2, null, 2));
console.log('Expected: [[0,10],[15,20],[25,30]]');
console.log('Match:', JSON.stringify(result2) === JSON.stringify([[0,10],[15,20],[25,30]]) ? '✓' : '✗');
console.log();

// Example 3
console.log('Example 3:');
const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold3 = 3;
console.log('Input:', JSON.stringify(ranges3));
console.log('Threshold:', threshold3);
const result3 = mergeTimeRanges(ranges3, threshold3);
console.log('Output:', JSON.stringify(result3, null, 2));
console.log('Expected: [[0,35]]');
console.log('Match:', JSON.stringify(result3) === JSON.stringify([[0,35]]) ? '✓' : '✗');
console.log();

console.log('=== Additional Tests ===\n');

// Overlapping ranges
console.log('Test: Overlapping ranges');
console.log('Output:', JSON.stringify(mergeTimeRanges([[0, 5], [3, 8], [10, 15]], 0)));
console.log('Expected: [[0,8],[10,15]]\n');

// Touching ranges
console.log('Test: Touching ranges');
console.log('Output:', JSON.stringify(mergeTimeRanges([[0, 5], [5, 10], [10, 15]], 0)));
console.log('Expected: [[0,15]]\n');

// Unsorted input
console.log('Test: Unsorted input');
console.log('Output:', JSON.stringify(mergeTimeRanges([[10, 15], [0, 5], [3, 8]], 0)));
console.log('Expected: [[0,8],[10,15]]\n');

// Empty array
console.log('Test: Empty array');
console.log('Output:', JSON.stringify(mergeTimeRanges([], 0)));
console.log('Expected: []\n');

// Error handling
console.log('Test: Error handling (start > end)');
try {
  mergeTimeRanges([[5, 0]], 0);
  console.log('ERROR: Should have thrown!\n');
} catch (e) {
  console.log('Correctly caught error:', e.message, '\n');
}

console.log('=== Tests Complete ===');