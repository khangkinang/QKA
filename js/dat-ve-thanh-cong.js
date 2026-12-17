function showConfirmation() {
  if (!isCustomer()) return;
  const code = new URLSearchParams(location.search).get("order");
  const order = QKA.orders().find(o => o.code === code && o.owner === QKA.customer);
  if (!order || order.status !== "upcoming") return location.replace("ve-cua-toi.html");
  const event = QKA.find(order.eventId);
  const [hour, date] = event.time.split(" • ");
  document.querySelector(".e-ticket__event img").src = "images/posters/" + event.id + ".png";
  document.querySelector(".e-ticket__kind").textContent = event.category;
  document.querySelector(".e-ticket__title").textContent = event.name;
  document.querySelector(".e-ticket__info .ev-card__meta").textContent = event.place;
  const fields = [date, hour, QKA.summary(order), order.quantity + " vé", "#" + order.code, QKA.money(order.total)];
  document.querySelectorAll(".e-ticket__grid dd").forEach((el,i) => {
    (el.querySelector(".price") || el).textContent = fields[i];
  });
}
showConfirmation();
window.addEventListener("pageshow", showConfirmation);
window.addEventListener("storage", showConfirmation);
