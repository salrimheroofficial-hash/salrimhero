(function () {
  "use strict";

  const grid = document.getElementById("products");
  const searchInput = document.getElementById("searchInput");
  const clearSearch = document.getElementById("clearSearch");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const resetButton = document.getElementById("resetButton");
  const filters = [...document.querySelectorAll(".filter")];
  let activeCategory = "전체";

  const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[char]);

  function productCard(product) {
    const badge = product.badge === "BEST" || product.badge === "NEW"
      ? `<span class="badge badge--${product.badge.toLowerCase()}">${product.badge === "BEST" ? "★ " : ""}${product.badge}</span>` : "";
    return `
      <article class="product-card">
        <div class="product-card__visual product-card__visual--${escapeHTML(product.category)}">
          <span class="product-number">No.${escapeHTML(product.no)}</span>
          ${badge}
          <span class="product-icon" aria-hidden="true">${({ 주방: "🍳", 욕실: "🫧", 건강: "💪", 차량: "🚗", 생활: "🏠" })[product.category] || "✨"}</span>
        </div>
        <div class="product-card__body">
          <span class="category">${escapeHTML(product.category)}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description || "살림히어로 추천 생활 아이템")}</p>
          <a class="buy-button" href="${escapeHTML(product.link)}" target="_blank" rel="noopener noreferrer sponsored" aria-label="${escapeHTML(product.name)} 쿠팡에서 보기">
            쿠팡에서 보기 <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`;
  }

  function render() {
    const query = searchInput.value.trim().toLowerCase().replace(/^no\.?\s*/i, "");
    const visible = PRODUCTS.filter((product) => {
      const categoryMatches = activeCategory === "전체" || product.category === activeCategory;
      const searchMatches = !query || String(product.no) === query || product.name.toLowerCase().includes(query);
      return categoryMatches && searchMatches;
    });
    grid.innerHTML = visible.map(productCard).join("");
    resultCount.textContent = visible.length;
    emptyState.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    clearSearch.hidden = searchInput.value.length === 0;
  }

  searchInput.addEventListener("input", render);
  document.getElementById("searchForm").addEventListener("submit", (event) => event.preventDefault());
  clearSearch.addEventListener("click", () => { searchInput.value = ""; searchInput.focus(); render(); });
  resetButton.addEventListener("click", resetAll);
  filters.forEach((button) => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    render();
  }));

  function resetAll() {
    searchInput.value = "";
    activeCategory = "전체";
    filters.forEach((item, index) => {
      item.classList.toggle("is-active", index === 0);
      item.setAttribute("aria-pressed", String(index === 0));
    });
    render();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();
