function bestTwo(scores) {
  let first = 0;
  let second = 0;

  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];

    if (score > first) {
      second = first;
      first = score;
    } else if (score > second) {
      second = score;
    }
  }

  return first + second;
}

function getWinner(players) {
  if (players.length === 0) return null;

  let winner = players[0];
  let bestTotal = bestTwo(winner.scores);

  for (let i = 1; i < players.length; i++) {
    const total = bestTwo(players[i].scores);

    if (total > bestTotal) {
      winner = players[i];
      bestTotal = total;
    }
  }

  return {
    name: winner.name,
    total: bestTotal,
    badge: getBadge(bestTotal),
  };
}

function getBadge(total) {
  return total >= 150 ? "Gold" : "Silver";
}
