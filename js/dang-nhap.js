const demoButtons = document.querySelectorAll(".demo__btn");

demoButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("email").value = button.dataset.email;
    document.getElementById("password").value = button.dataset.password;
  });
});

// Chỉ xử lý form đăng nhập. Hai nút demo bên dưới chỉ điền thông tin.
const loginForm = document.querySelector("#dang-nhap form");
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const account = Array.from(demoButtons).find(function (button) {
    return button.dataset.email === email && button.dataset.password === password;
  });

  if (!account) {
    document.getElementById("login-error").hidden = false;
    return;
  }

  localStorage.removeItem("qka.customer");
  sessionStorage.removeItem("qka.customer");

  localStorage.removeItem("qka.admin");
  sessionStorage.removeItem("qka.admin");
  if (email === "admin@email.com") {
    const adminStorage = loginForm.elements.remember.checked ? localStorage : sessionStorage;
    adminStorage.setItem("qka.admin", email);
    location.replace("admin-Concert.html");
    return;
  }

  const remember = loginForm.elements.remember.checked;
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem("qka.customer", email);
  const id = new URLSearchParams(location.search).get("event");
  location.replace(id ? "dat-ve.html?id=" + encodeURIComponent(id) : "index.html");
});

function clearError() {
  document.getElementById("login-error").hidden = true;
}
loginForm.addEventListener("input", clearError);
demoButtons.forEach(function (button) {
  button.addEventListener("click", clearError);
});
