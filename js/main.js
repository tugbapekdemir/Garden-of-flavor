import getMenu from "./api.js";
import {
  renderDetailPage,
  renderLoader,
  renderMenuCard,
  renderNotFound,
  uiElements,
} from "./ui.js";
document.addEventListener("DOMContentLoaded", async () => {
  // Api isteği at
  const menuData = await getMenu();
  // hangi sayfada olduğumuza karar ver
  if (
    window.location.pathname.includes("index.html") ||
    window.location.pathname.endsWith("/")
  ) {
    // Ana sayfa için menüyü direkt render et
    renderMenuCard(menuData);
    // uielements.categorybuttons bir nodelist
    uiElements.categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // butona tıklanınca butonun idsine eriş ...
        const selectedCategory = button.id;
        // menudata içerisindeki selectedCategory ...
        const filtredMenu = menuData.filter(
          (item) => item.category == selectedCategory
        );
        // filtrelenen ürünlere göre menulistesini renderla ...
        if (selectedCategory == "all") {
          renderMenuCard(menuData);
        } else {
          renderMenuCard(filtredMenu);
        }
      });
    });
  } else if (window.location.pathname.includes("detail.html")) {
    // Detail sayfası için
    renderLoader();
    // URL'den ID'yi al
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"));
    // Ürünü bul
    const product = menuData.find((item) => item.id === productId);
    setTimeout(() => {
      if (product) {
        renderDetailPage(product);
      } else {
        renderNotFound();
      }
    }, 1000);
  }
});
