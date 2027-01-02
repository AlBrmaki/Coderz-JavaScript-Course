const products = [
  { name: "Pen", available: true },
  { name: "Book", available: false },
  { name: "Bag", available: true },
];

const search = document.querySelector("#search");
const stock = document.querySelector("#stock");
const reset = document.querySelector("#reset");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");

function showProducts() {
  list.textContent = "";
  const text = search.value.trim().toLowerCase();
  let visible = 0;

  for (const product of products) {
    const nameMatches = product.name.toLowerCase().includes(text);
    const stockMatches = !stock.checked || product.available;

    if (nameMatches && stockMatches) {
      const item = document.createElement("li");
      item.textContent =
        product.name + " - " + (product.available ? "In stock" : "Sold out");
      list.append(item);
      visible++;
    }
  }

  count.textContent = "Results " + visible;
  empty.hidden = visible > 0;
}

search.addEventListener("input", showProducts);
stock.addEventListener("input", showProducts);

search.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    search.value = "";
    showProducts();
  }
});

reset.addEventListener("click", function () {
  search.value = "";
  stock.checked = false;
  showProducts();
});

showProducts();
