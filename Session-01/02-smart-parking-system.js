function calculateBlocks(minutes) {
  let partOfBlock = minutes % 15;
  let blocks = (minutes - partOfBlock) / 15;

  if (partOfBlock > 0) {
    blocks++;
  }

  return blocks;
}

function calculateBaseFee(minutes) {
  if (minutes <= 15) {
    return 0;
  }

  let fee;

  if (minutes <= 75) {
    fee = calculateBlocks(minutes - 15) * 2;
  } else {
    fee = 8 + calculateBlocks(minutes - 75) * 3;
  }

  return fee > 30 ? 30 : fee;
}

function applyDiscount(fee, isMember, hasCoupon) {
  let memberDiscount = isMember ? fee * 0.25 : 0;
  let couponDiscount = hasCoupon ? 6 : 0;

  let discount =
    memberDiscount > couponDiscount ? memberDiscount : couponDiscount;

  let finalFee = fee - discount;

  return finalFee < 0 ? 0 : finalFee;
}

function calculateParkingFee(minutes, isMember, hasCoupon) {
  if (minutes < 0) {
    return null;
  }

  let fee = calculateBaseFee(minutes);

  return applyDiscount(fee, isMember, hasCoupon);
}
