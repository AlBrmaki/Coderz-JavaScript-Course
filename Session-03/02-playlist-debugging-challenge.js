function createPlaylist(durations, maxDuration = 20) {
  //take a copy from the original array before sorting.
  const sorted = [...durations];

  //sort numbers, not strings.
  sorted.sort((a, b) => a - b);

  //include tracks equal to the duration limit.
  const selected = sorted.filter((duration) => duration <= maxDuration);

  //return the accumulated value.
  const totalMinutes = selected.reduce((total, duration) => {
    return total + duration;
  }, 0);

  return { selected, totalMinutes };
}

const durations = [12, 4, 20, 9, 25, 4];

console.log(createPlaylist(durations));
console.log(durations);
