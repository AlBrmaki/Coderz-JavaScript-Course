const orders = [
  { id: 101, customer: "Lina", status: "preparing" },
  { id: 102, customer: "Omar", status: "ready" },
  { id: 103, customer: "Sara", status: "collected" },
  { id: 104, customer: "Ali", status: "preparing" },
  { id: 105, customer: "Noor", status: "ready" },
];

function renderOrders(orders) {
  const preparingList = document.getElementById("preparingList");
  const readyList = document.getElementById("readyList");
  const preparingCount = document.getElementById("preparingCount");
  const readyCount = document.getElementById("readyCount");
  const emptyPreparing = document.getElementById("emptyPreparing");
  const emptyReady = document.getElementById("emptyReady");

  console.log(
    preparingList,
    readyList,
    preparingCount,
    readyCount,
    emptyPreparing,
    emptyReady,
  );

  preparingList.innerHTML = "";
  readyList.innerHTML = "";

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];

    if (order.status === "collected") {
      continue;
    }

    const li = document.createElement("li");
    li.textContent = `#${order.id} - ${order.customer}`;

    if (order.status === "preparing") {
      preparingList.appendChild(li);
    } else if (order.status === "ready") {
      li.classList.add("ready-order");
      readyList.appendChild(li);
    }
  }

  preparingCount.textContent = preparingList.children.length;
  readyCount.textContent = readyList.children.length;

  emptyPreparing.hidden = preparingList.children.length !== 0;
  emptyReady.hidden = readyList.children.length !== 0;
}

renderOrders(orders);
