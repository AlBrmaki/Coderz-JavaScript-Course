const standard = (amount) => amount;

const special = (amount) => (amount >= 50 ? amount * 2 : amount);

function rewardsReport(calculatePoints, ...purchases) {
  const validAmounts = purchases.filter((amount) => amount > 0);

  const points = validAmounts.map(calculatePoints);

  const totalPoints = points.reduce((total, point) => total + point, 0);

  return {
    points,
    totalPoints,
    validPurchases: validAmounts.length,
  };
}
