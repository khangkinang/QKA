(() => {
  const event = QKA.find(new URLSearchParams(location.search).get("id"));
  if (!isCustomer()) return;
  if (!event) return location.replace("index.html#catalog");

  const form = document.querySelector(".booking-layout");
  const get = selector => document.querySelector(selector);
  const link = get(".crumbs a:last-of-type");
  link.href = event.url;
  link.textContent = event.name;
  get(".summary__event img").src = "images/posters/" + event.id + ".png";
  get(".summary__event strong").textContent = event.name;
  const meta = document.querySelectorAll(".summary__event span");
  meta[0].textContent = event.time;
  meta[1].textContent = event.place;

  const quantities = event.tiers.map(() => 0);
  const list = get(".pick-list");
  const template = list.firstElementChild;
  const lines = get(".summary__lines");
  const fee = lines.lastElementChild;
  const submit = get("button[type=submit]");
  const message = get("#booking-error");
  list.replaceChildren();

  event.tiers.forEach((tier, i) => {
    const row = template.cloneNode(true);
    row.querySelector(".pick-row__dot").className = "pick-row__dot dot-" + ["svip","vip","cat1","cat2"][i];
    row.querySelector("strong").textContent = tier.name;
    row.querySelector(".pick-row__name span").textContent = tier.zone ? "· " + tier.zone : "";
    row.querySelector(".price").textContent = QKA.money(tier.price);
    row.querySelector(".stepper__value").setAttribute("aria-label", "Số vé " + tier.name);
    row.querySelectorAll("button").forEach((button, index) => {
      button.setAttribute("aria-label", (index ? "Thêm" : "Bớt") + " 1 vé " + tier.name);
      button.onclick = () => {
        quantities[i] += index ? 1 : -1;
        message.hidden = true;
        update();
      };
    });
    list.append(row);
  });

  function update() {
    const stock = QKA.stock(event);
    const count = quantities.reduce((sum,n) => sum+n, 0);
    let total = 0;
    lines.replaceChildren();
    event.tiers.forEach((tier,i) => {
      const row = list.children[i];
      const qty = quantities[i];
      const badge = row.querySelector(".badge");
      badge.textContent = "Còn " + stock[i];
      badge.className = "badge badge--" + (stock[i] <= 10 ? "orange" : "green");
      row.querySelector(".stepper__value").textContent = qty;
      const buttons = row.querySelectorAll("button");
      buttons[0].disabled = qty <= 0;
      buttons[1].disabled = count >= 6 || qty >= stock[i];
      if (!qty) return;
      total += qty * tier.price;
      const line = fee.cloneNode(true);
      line.firstElementChild.textContent = tier.name + " × " + qty;
      line.lastElementChild.textContent = QKA.money(tier.price * qty);
      lines.append(line);
    });
    lines.append(fee);
    get(".summary__total .price").textContent = QKA.money(total);
    submit.textContent = "Thanh toán " + QKA.money(total);
    submit.disabled = !count;
  }

  const phone = get("#b-phone");
  const name = get("#b-name");
  form.addEventListener("input", () => {
    phone.setCustomValidity("");
    name.setCustomValidity("");
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (submit.disabled) return;
    const digits = phone.value.replace(/[\s.-]/g, "");
    if (!name.value.trim()) name.setCustomValidity("Vui lòng nhập họ tên.");
    if (!/^(0|\+84)\d{9}$/.test(digits)) phone.setCustomValidity("Vui lòng kiểm tra số điện thoại.");
    if (!form.reportValidity()) return;
    submit.disabled = true;
    try {
      const order = QKA.book(event.id, quantities, {
        name: name.value.trim(), phone: digits, email: get("#b-email").value.trim(),
        payment: get(".pay-opt input:checked").closest("label").querySelector("strong").textContent
      });
      if (order) {
        location.replace("dat-ve-thanh-cong.html?order=" + order.code);
        return;
      }
      message.textContent = "Vui lòng kiểm tra lại số vé còn lại.";
    } catch {
      message.textContent = "Chưa lưu được đơn vé trên trình duyệt.";
    }
    message.hidden = false;
    update();
  });
  update();
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
})();
