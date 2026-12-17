// Dùng chung cho trang chủ, yêu thích và chi tiết.
function bookingLink(id) {
  return isCustomer() ? "dat-ve.html?id=" + id : "Login.html?event=" + id + "#dang-nhap";
}

function renderPrograms() {
  const orders = QKA.orders();
  const fmt = n => n.toLocaleString("vi-VN");
  document.querySelectorAll(".ticket-card, .ev-card, .program").forEach(card => {
    const id = card.dataset.event || card.querySelector(".fav-check")?.dataset.event ||
      card.querySelector(".ev-card__title a")?.hash.slice(1);
    const event = QKA.find(card.classList.contains("program") ? card.id : id);
    if (!event) return;
    const left = QKA.stock(event, orders);
    const available = left.reduce((a,b) => a+b, 0);
    const sold = event.capacity - available;
    const percent = Math.round(sold / event.capacity * 100);
    const price = QKA.money(Math.min(...event.tiers.map(t => t.price)));
    const [day, month] = event.time.split(" • ")[1].split(".");
    const set = (selector, value) => {
      const el = card.querySelector(selector);
      if (el) el.textContent = value;
    };
    if (card.classList.contains("program")) {
      set(".detail-info__title", event.name);
      set(".buy-box .price", price);
      set(".ticket-one .price", price);
      const meta = card.querySelectorAll(".meta-item dd");
      meta[0].textContent = event.time;
      meta[1].textContent = event.place;
      set(".stock strong", available + " / " + event.capacity + " vé");
      const bar = card.querySelector(".stock__bar span");
      if (bar) bar.style.width = available / event.capacity * 100 + "%";
      card.querySelectorAll(".tier-row").forEach((row,i) => {
        row.querySelector(".price").textContent = QKA.money(event.tiers[i].price);
        row.querySelector(".badge").textContent = "Còn " + left[i];
      });
      set(".ticket-one__name span", "Còn " + available + " vé · tối đa 6 vé / đơn");
      card.querySelectorAll(".buy-box a.btn, .detail-side a.btn").forEach(a => a.href = bookingLink(event.id));
      return;
    }
    set(".ticket-title, .ev-card__title a", event.name);
    set(".date-pill strong, .ev-card__date strong", day);
    set(".date-pill span, .ev-card__date span", "Thg " + Number(month));
    const meta = card.querySelectorAll(".meta-row span, .ev-card__meta");
    meta[0].textContent = event.time;
    meta[1].textContent = event.place;
    set(".price-value, .price", price);
    set(".progress-pct", "Đã bán " + percent + "%");
    set(".ticket-progress > span", fmt(sold) + " / " + fmt(event.capacity) + " vé");
    if (event.id === "signature-douyin") set(".urgency-tag", "ĐÃ BÁN " + percent + "%");
    card.querySelectorAll(".seg-block").forEach((el,i) => el.classList.toggle("filled", i < Math.round(percent/10)));
    const link = card.querySelector(".btn-navy, .ev-card__foot .btn");
    if (link) link.href = bookingLink(event.id);
  });
  const spot = document.querySelector("#spotlight .btn-sky");
  if (spot) spot.href = bookingLink("kosmik");
  const first = document.querySelector(".program");
  if (first) {
    const current = document.getElementById(location.hash.slice(1));
    document.querySelector(".header-actions .btn--dark").href =
      bookingLink(current?.classList.contains("program") ? current.id : first.id);
  }
}
renderPrograms();
window.addEventListener("pageshow", renderPrograms);
window.addEventListener("hashchange", renderPrograms);
window.addEventListener("storage", renderPrograms);
