// Dùng chung cho trang chủ, Yêu thích và Vé của tôi.
function isCustomer() {
  return QKA.signedIn();
}

const accountHeader = document.querySelector("#account-header");
if (accountHeader && isCustomer()) {
  document.querySelector(".site-header").replaceWith(accountHeader.content.cloneNode(true));
}
function updateMenu() {
  const signedIn = isCustomer();
  if (accountHeader && signedIn !== !!document.querySelector("[data-ticket-count]")) return location.reload();
  if (document.body.hasAttribute("data-customer-page")) {
    document.body.hidden = !signedIn;
    if (!signedIn) {
      location.replace("Login.html#dang-nhap");
      return;
    }
  }
  document.body.classList.toggle("customer", signedIn);
  const menu = document.querySelector(".user-menu");
  if (menu) menu.open = false;
}

document.querySelectorAll("[data-logout]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    localStorage.removeItem("qka.customer");
    sessionStorage.removeItem("qka.customer");
    location.replace("index.html");
  });
});

updateMenu();
window.addEventListener("pageshow", function (event) {
  if (event.persisted) updateMenu();
});
window.addEventListener("storage", function (event) {
  if (event.key === "qka.customer" || event.key === null) updateMenu();
});
