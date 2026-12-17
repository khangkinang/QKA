// Phiên quản trị mô phỏng, dùng chung cho 5 trang Admin.
(() => {
  const key = "qka.admin";
  const login = "Login.html#dang-nhap";

  function checkSession() {
    const active = sessionStorage.getItem(key) === "admin@email.com" ||
                   localStorage.getItem(key) === "admin@email.com";
    document.documentElement.hidden = !active;
    if (!active) location.replace(login);
  }

  checkSession();
  window.addEventListener("pageshow", checkSession);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) checkSession();
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".sidebar-logout")) return;
    event.preventDefault();
    sessionStorage.removeItem(key);
    localStorage.removeItem(key);
    checkSession();
  });
})();
