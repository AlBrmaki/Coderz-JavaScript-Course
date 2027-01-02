const rates = [4, 3, 6, null, 2, 5, 3, 4, 2];

const schedule = document.querySelector("#schedule");
const form = document.querySelector("#planner");
const hours = document.querySelector("#hours");
const budget = document.querySelector("#budget");
const result = document.querySelector("#result");

for (let i = 0; i < rates.length; i++) {
  const item = document.createElement("li");
  const price = document.createElement("strong");
  price.textContent = rates[i] === null ? "Closed" : rates[i];
  if (rates[i] === null) item.classList.add("closed");
  item.append(i + 9 + "-" + (i + 10), document.createElement("br"), price);
  schedule.append(item);
}

function findBest(prices, duration) {
  let best = null;

  for (let start = 0; start <= prices.length - duration; start++) {
    let total = 0;
    let open = true;

    for (let i = start; i < start + duration; i++) {
      if (prices[i] === null) {
        open = false;
        break;
      }
      total += prices[i];
    }

    if (open && (best === null || total < best.total)) {
      best = { start: start, total: total };
    }
  }

  return best;
}

function isValid(text, min, max) {
  const number = Number(text);
  return (
    text !== "" && Number.isInteger(number) && number >= min && number <= max
  );
}

function clearResult() {
  result.textContent = "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const hoursText = hours.value.trim();
  const budgetText = budget.value.trim();

  if (!isValid(hoursText, 1, 9)) {
    result.textContent = "Check hours";
    return;
  }
  if (!isValid(budgetText, 0, 100)) {
    result.textContent = "Check budget";
    return;
  }

  const duration = Number(hoursText);
  const best = findBest(rates, duration);

  if (best === null) {
    result.textContent = "No open block";
  } else if (best.total > Number(budgetText)) {
    result.textContent = "Over budget | " + best.total + " JOD minimum";
  } else {
    const startHour = best.start + 9;
    result.textContent =
      startHour +
      ":00 - " +
      (startHour + duration) +
      ":00 | " +
      best.total +
      " JOD";
  }
});

hours.addEventListener("input", clearResult);
budget.addEventListener("input", clearResult);
