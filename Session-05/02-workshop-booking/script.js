const form = document.querySelector("#booking");
const seats = document.querySelector("#seats");
const kit = document.querySelector("#kit");
const result = document.querySelector("#result");

function clearResult() {
  result.textContent = "";
}

function showTotal(event) {
  event.preventDefault(); // should add () to call the function, without it , just reference to it.
  const count = Number(seats.value.trim());
  if (!Number.isFinite(count) || count % 1 !== 0 || count < 1 || count > 6) {
    // 6 is allowed, so remove = to skip it.
    result.textContent = "Enter 1 to 6 seats.";
    return;
  }

  let total = count * 12;
  // kit.value will return "on" so always true, using checked is return boolean.
  //total should  multiply count by 3 to add 3 per kit.
  if (kit.checked) total += count * 3; 
  result.textContent = total + " JOD";
}

form.addEventListener("submit", showTotal); //input work with every single character, but form just on submet.
seats.addEventListener("input", clearResult);
kit.addEventListener("input", clearResult);// remove () to reference to the function without call it.
