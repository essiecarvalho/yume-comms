(function () {
  let activeCurrency = COMMISSION_DATA.currency.default || "USD";

  const slotBadge = document.getElementById("slot-badge");
  const siteTitle = document.getElementById("site-title");
  const siteSubtitle = document.getElementById("site-subtitle");
  const footerText = document.getElementById("footer-text");
  const currencyNote = document.getElementById("currency-note");
  const currencyButtons = document.querySelectorAll(".currency-btn");

  const tiersGrid = document.getElementById("tiers-grid");
  const addonsGrid = document.getElementById("addons-grid");
  const tosGrid = document.getElementById("tos-grid");
  const contactBox = document.getElementById("contact-box");

  const wordCountInput = document.getElementById("word-count");
  const baseRateInput = document.getElementById("base-rate");
  const modLore = document.getElementById("mod-lore");
  const modComplex = document.getElementById("mod-complex");
  const modRush = document.getElementById("mod-rush");
  const extraCharsInput = document.getElementById("extra-chars");

  const estBase = document.getElementById("est-base");
  const estAddons = document.getElementById("est-addons");
  const estTotal = document.getElementById("est-total");
  const estPaymentSplit = document.getElementById("est-payment-split");

  function formatMoney(amount) {
    const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
    if (activeCurrency === "BRL") {
      return `R$ ${safe.toFixed(2).replace(".", ",")}`;
    }
    return `$${safe.toFixed(2)}`;
  }

  function renderHeaderAndStatic() {
    slotBadge.textContent = COMMISSION_DATA.brand.slotStatus;
    siteTitle.textContent = COMMISSION_DATA.brand.title;
    siteSubtitle.textContent = COMMISSION_DATA.brand.subtitle;
    footerText.textContent = COMMISSION_DATA.brand.footer;

    addonsGrid.innerHTML = COMMISSION_DATA.addons
      .map(
        (item) => `
          <article class="addon-item">
            <div>
              <h3>${item.title}</h3>
              <p class="word-range">${item.detail}</p>
            </div>
            <div class="mod-badge">${item.modifier}</div>
          </article>
        `
      )
      .join("");

    tosGrid.innerHTML = COMMISSION_DATA.tos
      .map(
        (rule) => `
          <article class="tos-card">
            <h3>${rule.title}</h3>
            <p class="word-range">${rule.body}</p>
          </article>
        `
      )
      .join("");

    contactBox.innerHTML = `
      <h3>${COMMISSION_DATA.contact.heading}</h3>
      <p class="word-range">${COMMISSION_DATA.contact.text}</p>
    `;
  }

  function renderTiers() {
    const isBrl = activeCurrency === "BRL";
    currencyNote.textContent = isBrl
      ? COMMISSION_DATA.currency.noteBrl
      : COMMISSION_DATA.currency.noteUsd;

    tiersGrid.innerHTML = COMMISSION_DATA.tiers
      .map(
        (tier) => `
          <article class="card">
            <div>
              <h3>${tier.name}</h3>
              <div class="word-range">${tier.words}</div>
              <p class="word-range">${tier.description}</p>
            </div>
            <div class="price-tag">${isBrl ? tier.brl : tier.usd}</div>
          </article>
        `
      )
      .join("");
  }

  function syncDefaultRateForCurrency() {
    baseRateInput.value =
      activeCurrency === "BRL"
        ? COMMISSION_DATA.estimatorDefaults.baseRateBrlPer1k
        : COMMISSION_DATA.estimatorDefaults.baseRateUsdPer1k;
  }

  function updateEstimate() {
    const words = Math.max(0, Number(wordCountInput.value) || 0);
    const ratePer1k = Math.max(0, Number(baseRateInput.value) || 0);
    const extraChars = Math.max(0, Number(extraCharsInput.value) || 0);

    let extraPct = 0;
    if (modLore.checked) extraPct += Number(modLore.dataset.pct) || 0;
    if (modComplex.checked) extraPct += Number(modComplex.dataset.pct) || 0;
    if (modRush.checked) extraPct += Number(modRush.dataset.pct) || 0;
    extraPct += extraChars * 10;

    const baseAmount = (words / 1000) * ratePer1k;
    const addonAmount = baseAmount * (extraPct / 100);
    const totalAmount = baseAmount + addonAmount;

    estBase.textContent = formatMoney(baseAmount);
    estAddons.textContent = formatMoney(addonAmount);
    estTotal.textContent = formatMoney(totalAmount);

    const threshold = activeCurrency === "BRL" ? 130 : 50;
    if (totalAmount === 0) {
      estPaymentSplit.textContent = "";
    } else if (totalAmount < threshold) {
      estPaymentSplit.textContent = `Suggested payment: 100% upfront (${formatMoney(totalAmount)}).`;
    } else {
      const half = totalAmount / 2;
      estPaymentSplit.textContent = `Suggested split: ${formatMoney(half)} upfront + ${formatMoney(half)} at milestone/outline.`;
    }
  }

  currencyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCurrency = btn.dataset.currency;
      currencyButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderTiers();
      syncDefaultRateForCurrency();
      updateEstimate();
    });
  });

  [wordCountInput, baseRateInput, modLore, modComplex, modRush, extraCharsInput].forEach((el) => {
    el.addEventListener("input", updateEstimate);
    el.addEventListener("change", updateEstimate);
  });

  renderHeaderAndStatic();
  renderTiers();
  syncDefaultRateForCurrency();
  updateEstimate();
})();