function minBoxes(items, largeBoxes, smallBoxes) {
  // if threre is no items return 0.
  if (items === 0) {
    return 0;
  }

  //calculate number of large boxes needed.
  let large = (items - (items % 5)) / 5;

  //check if threre are enough large boxes.
  if (large > largeBoxes) {
    large = largeBoxes;
  }

  //after use large boxes,check remaining items.
  let remaining = items - large * 5;

  //if remaining after using large boxes is 1 or 2, we need to reduce large boxes to use small boxes fully.
  if (remaining % 3 === 1) {
    large--;
  } else if (remaining % 3 === 2) {
    large -= 2;
  }

  //after reducing large boxes, check if we have enough large boxes.
  if (large < 0) {
    return -1;
  }

  //calculate remaining items after using large boxes and fill small boxes.
  remaining = items - large * 5;

  let small = remaining / 3;

  //check if there are enough small boxes.
  if (small > smallBoxes) {
    return -1;
  }

  //return total boxes used.
  return large + small;
}
