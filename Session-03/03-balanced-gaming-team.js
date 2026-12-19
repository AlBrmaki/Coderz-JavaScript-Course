function findBalancedTeam(levels, teamSize) {
  if (teamSize < 2 || teamSize > levels.length) {
    return null;
  }

  const sorted = [...levels].sort((a, b) => a - b);

  let best = null;

  for (let i = 0; i <= sorted.length - teamSize; i++) {
    const team = [];
    let total = 0;

    for (let j = i; j < i + teamSize; j++) {
      team.push(sorted[j]);
      total += sorted[j];
    }

    const difference = team[teamSize - 1] - team[0];

    if (
      best === null ||
      difference < best.difference ||
      (difference === best.difference && total > best.total)
    ) {
      best = { team, difference, total };
    }
  }

  return best;
}
