/**
 * Lucas: Efficient lane assignment algorithm for timeline items
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * Items that don't overlap can share the same lane for space efficiency.
 * @param {Array} items - Array of timeline items with start and end dates
 * @returns {Array} An array of arrays containing items organized by lanes
 */
function assignLanes(items) {
  // Lucas: Sort items by start date to process them chronologically
  const sortedItems = items.sort((a, b) =>
      new Date(a.start) - new Date(b.start)
  );
  const lanes = [];

  // Lucas: Try to assign item to an existing lane, create new lane if needed
  function assignItemToLane(item) {
      for (const lane of lanes) {
          // Lucas: Check if item can fit in this lane (no overlap with last item)
          if (new Date(lane[lane.length - 1].end) < new Date(item.start)) {
              lane.push(item);
              return;
          }
      }
      // Lucas: No available lane found, create a new one
      lanes.push([item]);
  }

  // Lucas: Process each item and assign to appropriate lane
  for (const item of sortedItems) {
      assignItemToLane(item);
  }
  return lanes;
}

export default assignLanes;
