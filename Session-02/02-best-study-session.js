function bestStudySession(durations, availableTime) {
  let best = null;

  for (let i = 0; i < durations.length; i++) {
    let minutes = 0;

    for (let j = i; j < durations.length; j++) {
      minutes += durations[j];

      if (minutes > availableTime) {
        break;
      }

      const count = j - i + 1;

      if (
        best === null ||
        count > best.count ||
        (count === best.count && minutes > best.minutes)
      ) {
        best = {
          start: i + 1,
          end: j + 1,
          count: count,
          minutes: minutes,
        };
      }
    }
  }

  return best;
}
