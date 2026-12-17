const ticketTabs = document.querySelectorAll(".tab-pill[data-status]");
const ticketList = document.querySelector(".my-tickets");
let selectedStatus = "upcoming";

function getOrders() {
  if (!isCustomer()) return [];
  return QKA.orders().filter(order => order.owner === QKA.customer).map(order => {
    const event = QKA.find(order.eventId);
    return { ...event, ...order, poster: event.id };
  });
}

function cancelOrder(code) {
  if (!getOrders().some(order => order.code === code)) return;
  QKA.cancel(code);
  showTickets();
}

function createTicket(order) {
  const card = document.getElementById("ticket-template").content.firstElementChild.cloneNode(true);
  card.querySelector("img").src = "images/posters/" + order.poster + ".png";
  card.querySelector(".my-ticket__cat").textContent = order.category;
  card.querySelector("h2").textContent = order.name;
  const meta = card.querySelectorAll(".my-ticket__meta");
  meta[0].textContent = order.time;
  meta[1].textContent = order.place;
  card.querySelector("dd").textContent = QKA.summary(order);
  card.querySelector(".code").textContent = "#" + order.code;

  const statusInfo = {
    upcoming: ["Đã thanh toán", "green"],
    pending: ["Chờ thanh toán", "orange"],
    past: ["Đã diễn ra", "gray"],
    cancelled: ["Đã hủy", "red"]
  };
  const badge = card.querySelector(".badge");
  badge.textContent = statusInfo[order.status][0];
  badge.className = "badge badge--" + statusInfo[order.status][1];

  if (order.status === "upcoming" || order.status === "pending") {
    card.querySelector("button").addEventListener("click", function () {
      cancelOrder(order.code);
    });
  } else {
    card.querySelector(".my-ticket__actions").remove();
  }
  return card;
}

function showTickets() {
  if (!isCustomer()) return;
  const orders = getOrders();
  // Menu tính tất cả vé, kể cả vé đã hủy. Mỗi tab đếm số đơn.
  const total = orders.reduce((sum, order) => sum + order.quantity, 0);
  document.querySelector("[data-ticket-count]").textContent = total;
  if (!ticketList) return;

  ticketTabs.forEach(function (tab) {
    const status = tab.dataset.status;
    tab.querySelector("span").textContent = orders.filter(order => order.status === status).length;
    tab.classList.toggle("is-active", selectedStatus === status);
    tab.setAttribute("aria-selected", String(selectedStatus === status));
  });
  ticketList.replaceChildren();
  orders.forEach(function (order) {
    if (order.status === selectedStatus) ticketList.appendChild(createTicket(order));
  });
  document.querySelector(".empty-state").hidden = ticketList.childElementCount > 0;
}

ticketTabs.forEach(function (tab) {
  tab.addEventListener("click", function (event) {
    event.preventDefault();
    selectedStatus = tab.dataset.status;
    showTickets();
  });
});

showTickets();
window.addEventListener("pageshow", showTickets);
window.addEventListener("storage", showTickets);
