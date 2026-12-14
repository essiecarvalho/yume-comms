(function () {
  const filterBar = document.getElementById("portfolio-filters");
  const portfolioGrid = document.getElementById("portfolio-grid");

  const modal = document.getElementById("sample-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");

  let selectedCategory = "All";

  function getCategories() {
    const set = new Set(["All"]);
    COMMISSION_DATA.samples.forEach((s) => set.add(s.category));
    return Array.from(set);
  }

  function renderFilters() {
    filterBar.innerHTML = getCategories()
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-btn ${cat === selectedCategory ? "active" : ""}"
            data-category="${cat}"
          >
            ${cat}
          </button>
        `
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.category;
        renderFilters();
        renderSamples();
      });
    });
  }

  function openSample(sample) {
    modalTag.textContent = sample.category;
    modalTitle.textContent = sample.title;
    modalMeta.textContent = sample.length;
    modalBody.innerHTML = sample.excerpt
      .split("\n\n")
      .map((para) => `<p>${para}</p>`)
      .join("");
    modal.classList.remove("hidden");
  }

  function closeSample() {
    modal.classList.add("hidden");
  }

  function renderSamples() {
    const visible =
      selectedCategory === "All"
        ? COMMISSION_DATA.samples
        : COMMISSION_DATA.samples.filter((s) => s.category === selectedCategory);

    portfolioGrid.innerHTML = visible
      .map(
        (sample) => `
          <article class="sample-card">
            <div>
              <div class="sample-tag">${sample.category} • ${sample.length}</div>
              <h3>${sample.title}</h3>
              <p class="word-range">${sample.summary}</p>
            </div>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              <button type="button" class="read-btn" data-id="${sample.id}">Read Excerpt</button>
              ${
                sample.docUrl
                  ? `<a class="read-btn" href="${sample.docUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none;">Full Doc ↗</a>`
                  : ""
              }
            </div>
          </article>
        `
      )
      .join("");

    portfolioGrid.querySelectorAll("button.read-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = COMMISSION_DATA.samples.find((s) => s.id === btn.dataset.id);
        if (found) openSample(found);
      });
    });
  }

  modalClose.addEventListener("click", closeSample);
  modalBackdrop.addEventListener("click", closeSample);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeSample();
    }
  });

  renderFilters();
  renderSamples();
})();