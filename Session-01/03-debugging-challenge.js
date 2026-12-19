// function classifyPlayer(pointsText, solved, hasBonus) {
//   const points = Number(pointsText);
//   if (points < 0 && points > 100) return null; // it's impossible for points to be less than 0 and greater than 100 at same time. it should be || not &&
//   let bonus = 0;
//   if (hasBonus) {
//     let bonus = 5; //here, should call bouns not declare it. we should remove 'let'.
//   }
//   const total = pointsText + bonus; //pointsText is string, it should be points to sum it correctly.

//   if (total >= 60 || solved >= 3) {
//     //should pass just if both conditions success, so it should be && not ||.
//     //
//     return "Qualified";
//   }
//   if (total >= 90 && solved === 5) {
//     //any one has above 90 points, will has also qualified, so this condition should be at first.
//     return "Finalist";
//   }
//   console.log("Eliminated"); // there is no return here, so anyone eliminated will return undefined.
// }

// console.log(classifyPlayer("85", 5, true)); // Qualified
// console.log(classifyPlayer("0", 2, false)); // Eliminated, undefined
// console.log(classifyPlayer("55", 3, false)); // Eliminated
// console.log(classifyPlayer("101", 5, false)); // Eliminated
// console.log(classifyPlayer("95", 5, false)); // Finalist

//Fixed Code:
function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);

  if (points < 0 || points > 100) {
    return null;
  }

  let bonus = 0;
  if (hasBonus) {
    bonus = 5;
  }

  const total = points + bonus;
  if (total >= 90 && solved === 5) {
    return "Finalist";
  }

  if (total >= 60 && solved >= 3) {
    return "Qualified";
  }
  return "Eliminated";
}

console.log(classifyPlayer("85", 5, true)); // Finalist
console.log(classifyPlayer("85", 5, false)); // Qualified
console.log(classifyPlayer("55", 3, true)); // Qualified
console.log(classifyPlayer("55", 3, false)); // Eliminated
console.log(classifyPlayer("90", 4, false)); // Qualified
console.log(classifyPlayer("95", 2, false)); // Eliminated
console.log(classifyPlayer("100", 5, true)); // Finalist
console.log(classifyPlayer("0", 0, false)); // Eliminated
console.log(classifyPlayer("-1", 5, true)); // null
console.log(classifyPlayer("101", 5, false)); // null
