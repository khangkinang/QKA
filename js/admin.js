const tableBody = document.querySelector("tbody");
const orderTemplate = tableBody.querySelector("tr").cloneNode(true);

function renderOrders(orders) {
  const labels = {
    upcoming: ["Đã thanh toán", "green"],
    pending: ["Chờ thanh toán", "orange"],
    cancelled: ["Đã hủy", "red"]
  };
  const statuses = ["all", "upcoming", "pending", "cancelled"];
  document.querySelectorAll(".tab-count").forEach((el,i) => {
    el.textContent = orders.filter(order => !i || order.status === statuses[i]).length;
  });
  tableBody.replaceChildren();
  for (const order of orders) {
    const event = QKA.find(order.eventId);
    const row = orderTemplate.cloneNode(true);
    row.querySelector(".code").textContent = "#" + order.code;
    row.cells[1].querySelector("strong").textContent = order.recipient.name;
    row.cells[1].querySelector(".sub").textContent = order.recipient.email;
    row.querySelector("img").src = "images/posters/" + event.id + ".png";
    row.querySelector(".ev-cell strong").textContent = event.name;
    row.querySelector(".ev-cell .sub").textContent = QKA.summary(order);
    row.querySelector(".price").textContent = QKA.money(order.total);
    const badge = row.querySelector(".badge");
    badge.textContent = labels[order.status][0];
    badge.className = "badge badge--" + labels[order.status][1];
    const cancel = row.querySelector(".btn--danger");
    if (order.status === "cancelled") cancel.remove();
    else cancel.onclick = e => {
      e.preventDefault();
      QKA.cancel(order.code);
      renderAdmin();
    };
    tableBody.append(row);
  }
  document.querySelector(".pager-info").textContent = "Hiển thị " + orders.length + " đơn";
}

function renderAdmin() {
  const orders = QKA.orders();
  if (document.querySelector("#q-don")) return renderOrders(orders);
  const events = QKA.events.filter(event => (event.tiers.length > 1) === (document.body.dataset.group === "concert"));
  const paid = orders.filter(order => order.status === "upcoming" && events.some(e => e.id === order.eventId));
  const values = document.querySelectorAll(".stat__value");
  const notes = document.querySelectorAll(".stat__sub");
  values[0].textContent = events.length;
  values[1].textContent = paid.reduce((sum,o) => sum + o.quantity, 0);
  values[2].textContent = QKA.money(paid.reduce((sum,o) => sum + o.total, 0));
  notes[0].textContent = "Đang bán " + events.filter(e => QKA.stock(e, orders).some(n => n > 0)).length;
  notes[1].textContent = notes[2].textContent = "Theo đơn đã thanh toán";
  events.forEach((event,i) => {
    const row = tableBody.rows[i];
    const [time,date] = event.time.split(" • ");
    const prices = event.tiers.map(t => t.price);
    row.querySelector(".ev-cell strong").textContent = event.name;
    row.querySelector(".ev-cell .sub").textContent = event.place;
    row.querySelector(".kind").textContent = event.category;
    row.cells[2].firstChild.textContent = date;
    row.cells[2].querySelector(".sub").textContent = time;
    row.querySelector(".price").textContent = (prices.length > 1 ? Math.min(...prices).toLocaleString("vi-VN") + " – " : "") + QKA.money(Math.max(...prices));
    const available = QKA.stock(event, orders).some(n => n > 0);
    const badge = row.querySelector(".badge");
    badge.textContent = available ? "Đang bán" : "Hết vé";
    badge.className = "badge badge--" + (available ? "green" : "red");
  });
}
renderAdmin();
window.addEventListener("pageshow", renderAdmin);
window.addEventListener("storage", renderAdmin);
