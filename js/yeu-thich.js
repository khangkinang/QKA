// Chỉ tạo danh sách mẫu ở lần đầu, không tạo lại khi người dùng đã bỏ hết tim.
const favoriteKey = "qka.demo.favorites";
const favoriteTabs = document.querySelectorAll(".seg [role=tab]");
const favoriteCards = document.querySelectorAll(".ev-card[data-event]");
const hearts = document.querySelectorAll(".fav-check[data-event]");
let activeGroup = "all";

function getFavorites() {
  if (localStorage.getItem(favoriteKey) === null) {
    const initial = ["kosmik", "dong-chay-thanh-am", "signature-douyin"];
    localStorage.setItem(favoriteKey, JSON.stringify(initial));
  }
  return JSON.parse(localStorage.getItem(favoriteKey));
}

function showFavorites() {
  if (!isCustomer()) return;
  const saved = getFavorites();
  document.querySelector("[data-saved-count]").textContent = saved.length;

  hearts.forEach(function (heart) {
    heart.checked = saved.includes(heart.dataset.event);
    heart.nextElementSibling.title = heart.checked ? "Bỏ yêu thích" : "Lưu vào Yêu thích";
  });

  if (!favoriteCards.length) return;
  const counts = { all: saved.length, concert: 0, event: 0 };
  favoriteCards.forEach(function (card) {
    const selected = saved.includes(card.dataset.event);
    const group = card.dataset.group;
    if (selected) counts[group]++;
    card.hidden = !selected || (activeGroup !== "all" && activeGroup !== group);
  });
  favoriteTabs.forEach(function (tab) {
    const active = tab.dataset.group === activeGroup;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.querySelector(".seg__count").textContent = counts[tab.dataset.group];
  });
  document.querySelector(".empty-state").hidden = counts[activeGroup] > 0;
}

function saveHeart(id, selected) {
  if (!isCustomer()) return;
  const saved = new Set(getFavorites());
  if (selected) saved.add(id);
  else saved.delete(id);
  localStorage.setItem(favoriteKey, JSON.stringify([...saved]));
  showFavorites();
}

hearts.forEach(function (heart) {
  heart.addEventListener("change", function () {
    saveHeart(heart.dataset.event, heart.checked);
  });
});

favoriteCards.forEach(function (card) {
  card.querySelector(".ev-card__fav").addEventListener("click", function (event) {
    event.preventDefault();
    saveHeart(card.dataset.event, false);
  });
});

favoriteTabs.forEach(function (tab, index) {
  tab.dataset.group = ["all", "concert", "event"][index];
  tab.addEventListener("click", function (event) {
    event.preventDefault();
    activeGroup = tab.dataset.group;
    showFavorites();
  });
});

showFavorites();
window.addEventListener("pageshow", showFavorites);
window.addEventListener("storage", showFavorites);
