/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Basic validation - make sure we got valid inputs
  if (!Array.isArray(ranges)) {
    throw new TypeError('ranges must be an array');
  }
  
  if (typeof threshold !== 'number' || threshold < 0) {
    throw new TypeError('threshold must be a non-negative number');
  }
  
  // Nothing to merge if array is empty
  if (ranges.length === 0) {
    return [];
  }
  
  // Single range? Just return it after validation
  if (ranges.length === 1) {
    const [start, end] = ranges[0];
    validateRange(start, end);
    return [[start, end]];
  }
  
  // Validate each range before processing
  for (const range of ranges) {
    if (!Array.isArray(range) || range.length !== 2) {
      throw new TypeError('Each range must be an array of [start, end]');
    }
    validateRange(range[0], range[1]);
  }
  
  // Sort by start time so we can process ranges in order
  const sortedRanges = [...ranges].sort((a, b) => {
    if (a[0] !== b[0]) {
      return a[0] - b[0];
    }
    return a[1] - b[1];
  });
  
  // Start merging ranges
  const merged = [];
  let [currentStart, currentEnd] = sortedRanges[0];
  
  for (let i = 1; i < sortedRanges.length; i++) {
    const [nextStart, nextEnd] = sortedRanges[i];
    const gap = nextStart - currentEnd;
    
    // If gap is small enough or ranges overlap, merge them
    if (gap <= threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // Gap too large - save current range and move to next
      merged.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }
  
  // Add the last merged range
  merged.push([currentStart, currentEnd]);
  
  return merged;
}

const validateRange = (start, end) => {
  if (typeof start !== 'number' || typeof end !== 'number') {
    throw new TypeError('Range start and end must be numbers');
  }
  
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    throw new TypeError('Range start and end must be finite numbers');
  }
  
  if (start > end) {
    throw new RangeError(`Invalid range: start (${start}) cannot be greater than end (${end})`);
  }
}

module.exports = {
  mergeTimeRanges
}