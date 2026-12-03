(() => {
  "use strict";

  const menuData = Array.isArray(window.MENU_DATA) ? window.MENU_DATA : [];
  const promotionsData = (Array.isArray(window.PROMOTIONS_DATA) ? window.PROMOTIONS_DATA : [])
    .filter((item) => item && item.enabled !== false && item.title && item.image);
  const OFFERS_CATEGORY_ID = "__offers__";
  const config = window.SITE_CONFIG || {};
  const categoryGrid = document.getElementById("menu-category-grid");
  const menuCount = document.getElementById("menu-count");
  const orderModal = document.getElementById("order-modal");
  const orderCategoryTabs = document.getElementById("order-category-tabs");
  const orderProducts = document.getElementById("order-products");
  const orderSearch = document.getElementById("order-search");
  const orderSearchClear = document.getElementById("order-search-clear");
  const orderActiveCategory = document.getElementById("order-active-category");
  const orderProductsCount = document.getElementById("order-products-count");
  const orderCart = [];
  let activeOrderCategoryId = menuData[0]?.id || "";
  let orderSearchTerm = "";
  let customerCoordinates = null;

  const arabicNumber = (value) => new Intl.NumberFormat("ar").format(value);

  function normalizeArabic(value) {
    return String(value || "")
      .toLocaleLowerCase("ar")
      .normalize("NFD")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ـًٌٍَُِّْ]/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // لا تُحسب الأصناف المخفية في الأعداد أو البحث أو العرض.
  function getVisibleItems(category) {
    return category.items.filter((item) => item.visible !== false);
  }

  function getPriceOptions(item) {
    const raw = String(item.price ?? "").trim();
    if (!raw) return [];
    return raw.split("|").map((part) => part.trim()).filter(Boolean).map((part) => {
      const match = part.match(/^(.*?)\s*[:：]\s*([\d,]+)\s*(?:ريال|ر\.ي\.?)?$/u);
      if (match) {
        return { label: match[1].trim() || "السعر الأساسي", price: Number(match[2].replace(/,/g, "")) };
      }
      const numeric = part.match(/^([\d,]+)\s*(?:ريال|ر\.ي\.?)?$/u);
      if (numeric) return { label: "السعر الأساسي", price: Number(numeric[1].replace(/,/g, "")) };
      return null;
    }).filter((option) => option && Number.isFinite(option.price) && option.price >= 0);
  }

  function formatPrice(value) {
    return `${new Intl.NumberFormat("ar-YE").format(Number(value) || 0)} ريال يمني`;
  }

  function getPromotionPrice(promotion) {
    if (Number.isFinite(Number(promotion?.price)) && String(promotion?.price ?? "").trim() !== "") {
      return Number(promotion.price);
    }
    const digits = String(promotion?.priceText || "").replace(/[^0-9]/g, "");
    return digits ? Number(digits) : null;
  }

  function visibleCategories() {
    return menuData.map((category) => ({
      ...category,
      visibleItems: category.items.filter((item) => item.visible !== false)
    })).filter((category) => category.visibleItems.length > 0);
  }

  function getTotalItems() {
    return visibleCategories().reduce((sum, category) => sum + category.visibleItems.length, 0);
  }

  function getCartTotal() {
    return orderCart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  }

  function getCartQuantity() {
    return orderCart.reduce((sum, line) => sum + line.quantity, 0);
  }

  function renderCategoryCards() {
    const categories = visibleCategories();
    if (menuCount) menuCount.textContent = `${arabicNumber(getTotalItems())} صنف ضمن ${arabicNumber(categories.length)} تصنيف`;
    if (!categoryGrid) return;

    categoryGrid.innerHTML = categories.map((category) => {
      const firstImage = category.visibleItems.find((item) => item.image)?.image || "";
      const firstAlt = category.visibleItems[0]?.name || category.name;
      return `
        <button class="menu-category-card" type="button" data-open-category="${escapeHTML(category.id)}">
          <span class="menu-category-image">
            ${firstImage ? `<img src="${escapeHTML(firstImage)}" alt="${escapeHTML(firstAlt)}" loading="lazy" decoding="async">` : '<span class="menu-category-image-fallback">بيت المندي</span>'}
            <span class="menu-category-count">${arabicNumber(category.visibleItems.length)} صنف</span>
          </span>
          <span class="menu-category-card-copy"><strong>${escapeHTML(category.name)}</strong><small>استكشف القسم <span aria-hidden="true">←</span></small></span>
        </button>`;
    }).join("");

    categoryGrid.querySelectorAll("[data-open-category]").forEach((button) => {
      button.addEventListener("click", () => openOrderModal(button.dataset.openCategory));
    });
  }

  function renderOrderCategories() {
    if (!orderCategoryTabs) return;
    const offersTab = `
      <button class="order-category-tab order-offers-tab${activeOrderCategoryId === OFFERS_CATEGORY_ID ? " is-active" : ""}" type="button"
        data-order-offers aria-pressed="${activeOrderCategoryId === OFFERS_CATEGORY_ID}">
        العروض <small>${arabicNumber(promotionsData.length)}</small>
      </button>`;
    const menuTabs = visibleCategories().map((category) => `
      <button class="order-category-tab${category.id === activeOrderCategoryId ? " is-active" : ""}" type="button"
        data-order-category="${escapeHTML(category.id)}" aria-pressed="${category.id === activeOrderCategoryId}">
        ${escapeHTML(category.name)} <small>${arabicNumber(category.visibleItems.length)}</small>
      </button>`).join("");
    orderCategoryTabs.innerHTML = offersTab + menuTabs;

    orderCategoryTabs.querySelector("[data-order-offers]")?.addEventListener("click", () => {
      activeOrderCategoryId = OFFERS_CATEGORY_ID;
      orderSearchTerm = "";
      if (orderSearch) orderSearch.value = "";
      if (orderSearchClear) orderSearchClear.hidden = true;
      renderOrderCategories();
      renderOrderProducts();
      orderCategoryTabs.querySelector("[data-order-offers]")?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });

    orderCategoryTabs.querySelectorAll("[data-order-category]").forEach((button) => {
      button.addEventListener("click", () => {
        activeOrderCategoryId = button.dataset.orderCategory;
        orderSearchTerm = "";
        if (orderSearch) orderSearch.value = "";
        if (orderSearchClear) orderSearchClear.hidden = true;
        renderOrderCategories();
        renderOrderProducts();
        orderCategoryTabs.querySelectorAll("[data-order-category]").forEach((activeButton) => {
          if (activeButton.dataset.orderCategory === activeOrderCategoryId) {
            activeButton.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
          }
        });
      });
    });
  }

  function orderProductCard(category, item, itemIndex) {
    const options = getPriceOptions(item);
    const firstOption = options[0];
    const optionControl = options.length > 1
      ? `<label class="order-option-field"><span>اختر الحجم أو النوع</span><select class="order-option-select" aria-label="اختر نوع ${escapeHTML(item.name)}">${options.map((option, index) => `<option value="${index}">${escapeHTML(option.label)} — ${arabicNumber(option.price)}</option>`).join("")}</select></label>`
      : `<div class="order-single-option">${firstOption?.label && firstOption.label !== "السعر الأساسي" ? escapeHTML(firstOption.label) : "السعر"}</div>`;
    const priceText = firstOption ? formatPrice(firstOption.price) : "السعر غير متاح";
    return `
      <article class="order-product-card" data-order-product data-category-id="${escapeHTML(category.id)}" data-item-index="${itemIndex}">
        <div class="order-product-image"><img src="${escapeHTML(item.image || "assets/images/logo.png")}" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async"></div>
        <div class="order-product-content">
          ${orderSearchTerm ? `<span class="order-product-category">${escapeHTML(category.name)}</span>` : ""}
          <h4>${escapeHTML(item.name)}</h4>
          ${item.description ? `<p>${escapeHTML(item.description)}</p>` : ""}
          ${optionControl}
          <div class="order-product-price" data-current-price>${priceText}</div>
          <div class="order-product-controls">
            <div class="order-quantity-control" aria-label="الكمية">
              <button type="button" data-product-qty-minus aria-label="تقليل الكمية">−</button>
              <span data-product-qty>1</span>
              <button type="button" data-product-qty-plus aria-label="زيادة الكمية">+</button>
            </div>
            <button type="button" class="order-add-button" data-add-to-cart ${options.length ? "" : "disabled"}>أضف للسلة</button>
          </div>
        </div>
      </article>`;
  }

  function orderPromotionCard(promotion, promotionIndex, selectedPromotionId = "") {
    const price = getPromotionPrice(promotion);
    const isSelected = selectedPromotionId && String(promotion.id) === String(selectedPromotionId);
    return `
      <article class="order-product-card order-promotion-card${isSelected ? " is-selected-offer" : ""}"
        data-order-promotion data-promotion-index="${promotionIndex}" id="order-promotion-${escapeHTML(promotion.id || promotionIndex)}">
        <div class="order-product-image">
          <img src="${escapeHTML(promotion.image)}" alt="${escapeHTML(promotion.title)}" loading="lazy" decoding="async">
          <span class="order-promotion-badge">${escapeHTML(promotion.badge || "عرض خاص")}</span>
        </div>
        <div class="order-product-content">
          <span class="order-product-category">عروض بيت المندي</span>
          <h4>${escapeHTML(promotion.title)}</h4>
          ${promotion.description ? `<p>${escapeHTML(promotion.description)}</p>` : ""}
          <div class="order-product-price" data-promotion-price>${price === null ? "يرجى تأكيد السعر" : formatPrice(price)}</div>
          <div class="order-product-controls">
            <div class="order-quantity-control" aria-label="الكمية">
              <button type="button" data-promotion-qty-minus aria-label="تقليل الكمية">−</button>
              <span data-promotion-qty>1</span>
              <button type="button" data-promotion-qty-plus aria-label="زيادة الكمية">+</button>
            </div>
            <button type="button" class="order-add-button" data-add-promotion ${price === null ? "disabled" : ""}>أضف العرض للسلة</button>
          </div>
        </div>
      </article>`;
  }

  function addPromotionToCart(card) {
    const promotion = promotionsData[Number(card.dataset.promotionIndex)];
    if (!promotion) return;
    const unitPrice = getPromotionPrice(promotion);
    if (unitPrice === null || !Number.isFinite(unitPrice)) return;
    const quantity = Math.max(1, Math.min(99, Number(card.querySelector("[data-promotion-qty]")?.textContent || 1)));
    const key = `promotion:${promotion.id || card.dataset.promotionIndex}`;
    const existing = orderCart.find((line) => line.key === key);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else orderCart.push({
      key,
      itemType: "promotion",
      promotionId: promotion.id || String(card.dataset.promotionIndex),
      name: promotion.title,
      categoryName: "العروض",
      optionLabel: "عرض خاص",
      unitPrice,
      quantity,
      image: promotion.image || ""
    });

    updateOrderCart();
    const addButton = card.querySelector("[data-add-promotion]");
    if (addButton) {
      const oldText = addButton.textContent;
      addButton.textContent = "أُضيف العرض للسلة ✓";
      addButton.classList.add("is-added");
      window.setTimeout(() => { addButton.textContent = oldText; addButton.classList.remove("is-added"); }, 1200);
    }
  }

  function renderOrderProducts(selectedPromotionId = "") {
    if (!orderProducts) return;
    const query = normalizeArabic(orderSearchTerm);
    let menuRows = [];
    let offerRows = [];

    if (query) {
      visibleCategories().forEach((category) => category.visibleItems.forEach((item) => {
        const haystack = normalizeArabic(`${item.name} ${category.name} ${item.description || ""}`);
        if (haystack.includes(query)) {
          menuRows.push({ category, item, itemIndex: category.items.findIndex((original) => original === item) });
        }
      }));
      offerRows = promotionsData.map((promotion, index) => ({ promotion, index }))
        .filter(({ promotion }) => normalizeArabic(`${promotion.title} ${promotion.description || ""} ${promotion.badge || ""}`).includes(query));
      if (orderActiveCategory) orderActiveCategory.textContent = "نتائج البحث";
    } else if (activeOrderCategoryId === OFFERS_CATEGORY_ID) {
      offerRows = promotionsData.map((promotion, index) => ({ promotion, index }));
      if (orderActiveCategory) orderActiveCategory.textContent = "عروض بيت المندي";
    } else {
      const category = visibleCategories().find((entry) => entry.id === activeOrderCategoryId) || visibleCategories()[0];
      if (category) {
        menuRows = category.visibleItems.map((item) => ({ category, item, itemIndex: category.items.findIndex((original) => original === item) }));
        if (orderActiveCategory) orderActiveCategory.textContent = category.name;
      }
    }

    const totalRows = menuRows.length + offerRows.length;
    if (orderProductsCount) orderProductsCount.textContent = `${arabicNumber(totalRows)} ${offerRows.length && !menuRows.length ? "عرض" : "نتيجة"}`;
    const cards = [
      ...menuRows.map(({ category, item, itemIndex }) => orderProductCard(category, item, itemIndex)),
      ...offerRows.map(({ promotion, index }) => orderPromotionCard(promotion, index, selectedPromotionId))
    ];
    orderProducts.innerHTML = cards.length
      ? cards.join("")
      : `<div class="order-empty-state"><strong>لم نجد نتائج مطابقة</strong><span>جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.</span></div>`;

    orderProducts.querySelectorAll("[data-order-product]").forEach((card) => {
      const select = card.querySelector(".order-option-select");
      const priceLabel = card.querySelector("[data-current-price]");
      const category = menuData.find((entry) => entry.id === card.dataset.categoryId);
      const item = category?.items[Number(card.dataset.itemIndex)];
      if (select && priceLabel && item) {
        select.addEventListener("change", () => {
          const option = getPriceOptions(item)[Number(select.value)];
          priceLabel.textContent = option ? formatPrice(option.price) : "السعر غير متاح";
        });
      }
      card.querySelector("[data-product-qty-minus]")?.addEventListener("click", () => {
        const qty = card.querySelector("[data-product-qty]");
        qty.textContent = String(Math.max(1, Number(qty.textContent) - 1));
      });
      card.querySelector("[data-product-qty-plus]")?.addEventListener("click", () => {
        const qty = card.querySelector("[data-product-qty]");
        qty.textContent = String(Math.min(99, Number(qty.textContent) + 1));
      });
      card.querySelector("[data-add-to-cart]")?.addEventListener("click", () => addProductToCart(card));
    });

    orderProducts.querySelectorAll("[data-order-promotion]").forEach((card) => {
      card.querySelector("[data-promotion-qty-minus]")?.addEventListener("click", () => {
        const qty = card.querySelector("[data-promotion-qty]");
        qty.textContent = String(Math.max(1, Number(qty.textContent) - 1));
      });
      card.querySelector("[data-promotion-qty-plus]")?.addEventListener("click", () => {
        const qty = card.querySelector("[data-promotion-qty]");
        qty.textContent = String(Math.min(99, Number(qty.textContent) + 1));
      });
      card.querySelector("[data-add-promotion]")?.addEventListener("click", () => addPromotionToCart(card));
    });
  }

  function addProductToCart(card) {
    const category = menuData.find((entry) => entry.id === card.dataset.categoryId);
    const itemIndex = Number(card.dataset.itemIndex);
    const item = category?.items[itemIndex];
    if (!item) return;
    const options = getPriceOptions(item);
    const select = card.querySelector(".order-option-select");
    const optionIndex = select ? Number(select.value) : 0;
    const option = options[optionIndex];
    const quantity = Math.max(1, Math.min(99, Number(card.querySelector("[data-product-qty]")?.textContent || 1)));
    if (!option) return;

    const key = `${category.id}:${itemIndex}:${optionIndex}`;
    const existing = orderCart.find((line) => line.key === key);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else orderCart.push({
      key, categoryId: category.id, itemIndex, name: item.name,
      categoryName: category.name, optionLabel: option.label,
      unitPrice: option.price, quantity, image: item.image || ""
    });

    updateOrderCart();
    const addButton = card.querySelector("[data-add-to-cart]");
    if (addButton) {
      const oldText = addButton.textContent;
      addButton.textContent = "أُضيف للسلة ✓";
      addButton.classList.add("is-added");
      window.setTimeout(() => { addButton.textContent = oldText; addButton.classList.remove("is-added"); }, 1100);
    }
  }

  function updateOrderCart() {
    const count = getCartQuantity();
    const total = getCartTotal();
    ["menu-cart-count", "order-cart-count"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) element.textContent = arabicNumber(count);
    });
    ["order-footer-total", "order-cart-total", "checkout-total"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) element.textContent = formatPrice(total);
    });
    const footerCount = document.getElementById("order-cart-open-bottom");
    if (footerCount) footerCount.setAttribute("aria-label", `عرض السلة، ${count} صنف، الإجمالي ${total} ريال يمني`);
    renderOrderCart();
  }

  function renderOrderCart() {
    const container = document.getElementById("order-cart-lines");
    if (!container) return;
    if (!orderCart.length) {
      container.innerHTML = `<div class="order-empty-cart"><span aria-hidden="true">🛒</span><strong>سلتك فارغة حالياً</strong><p>ارجع إلى القائمة وأضف الأصناف التي ترغب بها.</p><button type="button" class="button button-primary" id="empty-cart-shop">استكشف القائمة</button></div>`;
      document.getElementById("empty-cart-shop")?.addEventListener("click", () => showOrderView("catalog"));
      return;
    }
    container.innerHTML = orderCart.map((line) => `
      <article class="order-cart-line" data-cart-key="${escapeHTML(line.key)}">
        <img src="${escapeHTML(line.image || "assets/images/logo.png")}" alt="" loading="lazy">
        <div class="order-cart-line-info"><strong>${escapeHTML(line.name)}</strong><small>${escapeHTML(line.categoryName || "قائمة الطعام")} · ${escapeHTML(line.optionLabel)} · ${formatPrice(line.unitPrice)}</small><b>${formatPrice(line.unitPrice * line.quantity)}</b></div>
        <div class="order-cart-line-actions">
          <div class="order-quantity-control"><button type="button" data-cart-decrease aria-label="تقليل الكمية">−</button><span>${arabicNumber(line.quantity)}</span><button type="button" data-cart-increase aria-label="زيادة الكمية">+</button></div>
          <button type="button" class="order-remove-line" data-cart-remove>حذف</button>
        </div>
      </article>`).join("");
    container.querySelectorAll("[data-cart-key]").forEach((row) => {
      const key = row.dataset.cartKey;
      row.querySelector("[data-cart-decrease]")?.addEventListener("click", () => changeCartQuantity(key, -1));
      row.querySelector("[data-cart-increase]")?.addEventListener("click", () => changeCartQuantity(key, 1));
      row.querySelector("[data-cart-remove]")?.addEventListener("click", () => {
        const index = orderCart.findIndex((line) => line.key === key);
        if (index >= 0) orderCart.splice(index, 1);
        updateOrderCart();
      });
    });
  }

  function changeCartQuantity(key, delta) {
    const line = orderCart.find((entry) => entry.key === key);
    if (!line) return;
    line.quantity += delta;
    if (line.quantity <= 0) orderCart.splice(orderCart.indexOf(line), 1);
    else line.quantity = Math.min(99, line.quantity);
    updateOrderCart();
  }

  function showOrderView(view) {
    document.querySelectorAll("[data-order-view]").forEach((element) => {
      element.hidden = element.id !== `order-${view}-view`;
    });
    const subtitle = document.getElementById("order-dialog-subtitle");
    const titles = {
      catalog: "اختر الأصناف والكميات المناسبة لك.",
      cart: "راجع أصنافك وكمياتها قبل إكمال الطلب.",
      checkout: "أدخل بياناتك ليتم تجهيز الطلب في واتساب."
    };
    if (subtitle) subtitle.textContent = titles[view] || "";
    if (view === "cart") updateOrderCart();
    if (view === "checkout") updateOrderCart();
  }

  function openOrderModal(categoryId, selectedPromotionId = "") {
    if (!orderModal) return;
    activeOrderCategoryId = categoryId === OFFERS_CATEGORY_ID
      ? OFFERS_CATEGORY_ID
      : (menuData.some((category) => category.id === categoryId) ? categoryId : (menuData[0]?.id || ""));
    orderSearchTerm = "";
    if (orderSearch) orderSearch.value = "";
    if (orderSearchClear) orderSearchClear.hidden = true;
    renderOrderCategories();
    renderOrderProducts(selectedPromotionId);
    updateOrderCart();
    showOrderView("catalog");
    orderModal.hidden = false;
    orderModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("order-modal-open");
    document.getElementById("order-modal-close")?.focus();
    if (selectedPromotionId) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(`order-promotion-${CSS.escape(String(selectedPromotionId))}`);
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  function closeOrderModal() {
    if (!orderModal) return;
    orderModal.hidden = true;
    orderModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("order-modal-open");
  }

  function setupOrderSearch() {
    orderSearch?.addEventListener("input", () => {
      orderSearchTerm = orderSearch.value;
      if (orderSearchClear) orderSearchClear.hidden = !orderSearchTerm;
      renderOrderProducts();
      if (orderSearchTerm) {
        orderCategoryTabs?.querySelectorAll("button").forEach((button) => button.classList.remove("is-active"));
      } else {
        renderOrderCategories();
      }
    });
    orderSearchClear?.addEventListener("click", () => {
      orderSearch.value = "";
      orderSearchTerm = "";
      orderSearchClear.hidden = true;
      renderOrderCategories();
      renderOrderProducts();
      orderSearch.focus();
    });
  }

  function setupOrderModal() {
    document.getElementById("open-order-menu")?.addEventListener("click", () => openOrderModal());
    document.getElementById("open-menu-cart")?.addEventListener("click", () => {
      openOrderModal();
      showOrderView("cart");
    });
    document.querySelectorAll("[data-order-close]").forEach((element) => element.addEventListener("click", closeOrderModal));
    document.getElementById("order-cart-open")?.addEventListener("click", () => showOrderView("cart"));
    document.getElementById("order-cart-open-bottom")?.addEventListener("click", () => showOrderView("cart"));
    document.getElementById("order-back-to-catalog")?.addEventListener("click", () => showOrderView("catalog"));
    document.getElementById("order-back-to-cart")?.addEventListener("click", () => showOrderView("cart"));
    document.getElementById("order-checkout-open")?.addEventListener("click", () => {
      if (!orderCart.length) return;
      showOrderView("checkout");
    });
    window.addEventListener("bait:open-offer-order", (event) => {
      const promotionId = String(event.detail?.promotionId || "");
      openOrderModal(OFFERS_CATEGORY_ID, promotionId);
    });
    orderModal?.addEventListener("click", (event) => {
      if (event.target === orderModal.querySelector(".order-modal-backdrop")) closeOrderModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && orderModal && !orderModal.hidden) closeOrderModal();
    });
    setupOrderSearch();
    document.getElementById("get-customer-location")?.addEventListener("click", requestCustomerLocation);
    document.getElementById("order-checkout-form")?.addEventListener("submit", sendOrderToWhatsApp);
  }

  function requestCustomerLocation() {
    const button = document.getElementById("get-customer-location");
    const status = document.getElementById("customer-location-status");
    if (!navigator.geolocation) {
      if (status) status.textContent = "المتصفح لا يدعم تحديد الموقع. يرجى كتابة العنوان بالتفصيل.";
      return;
    }
    if (status) status.textContent = "جارٍ طلب إذن تحديد الموقع...";
    if (button) { button.disabled = true; button.textContent = "جارٍ تحديد الموقع..."; }
    navigator.geolocation.getCurrentPosition((position) => {
      customerCoordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      };
      if (status) status.textContent = "تم تحديد موقعك بنجاح، وسيُرفق رابط الخريطة مع الطلب.";
      if (button) { button.disabled = false; button.innerHTML = '<span aria-hidden="true">✓</span> تم تحديد موقعي'; button.classList.add("is-located"); }
    }, (error) => {
      customerCoordinates = null;
      const messages = {
        1: "لم تسمح بالوصول إلى الموقع. يمكنك كتابة عنوانك يدوياً.",
        2: "تعذر تحديد موقعك حالياً. اكتب العنوان يدوياً أو حاول مرة أخرى.",
        3: "انتهت مهلة تحديد الموقع. حاول مرة أخرى أو اكتب العنوان يدوياً."
      };
      if (status) status.textContent = messages[error.code] || "تعذر تحديد الموقع. اكتب العنوان يدوياً.";
      if (button) { button.disabled = false; button.innerHTML = '<span aria-hidden="true">⌖</span> إعادة تحديد موقعي'; }
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }

  function sendOrderToWhatsApp(event) {
    event.preventDefault();
    const status = document.getElementById("order-send-status");
    const name = document.getElementById("customer-name")?.value.trim() || "";
    const phone = document.getElementById("customer-phone")?.value.trim() || "";
    const address = document.getElementById("customer-address")?.value.trim() || "";
    const orderType = document.getElementById("customer-order-type")?.value || "";
    const notes = document.getElementById("customer-notes")?.value.trim() || "";
    const phoneDigits = phone.replace(/\D/g, "");
    if (!orderCart.length) {
      if (status) status.textContent = "السلة فارغة. أضف صنفاً واحداً على الأقل.";
      showOrderView("cart");
      return;
    }
    if (name.length < 2 || phoneDigits.length < 7 || !orderType) {
      if (status) status.textContent = "يرجى إدخال الاسم ورقم هاتف صحيح وتحديد نوع الطلب (محلي أو سفري).";
      return;
    }

    const restaurantWhatsApp = String(config.orderWhatsAppNumber || (config.phoneNumbers || [])[0] || "+967775577200").replace(/\D/g, "");
    const groupedLines = new Map();
    orderCart.forEach((line) => {
      const sectionName = line.itemType === "promotion" ? "العروض" : (line.categoryName || "أصناف أخرى");
      if (!groupedLines.has(sectionName)) groupedLines.set(sectionName, []);
      groupedLines.get(sectionName).push(line);
    });
    const orderRows = [];
    let rowNumber = 0;
    groupedLines.forEach((lines, sectionName) => {
      orderRows.push("", `【 ${sectionName} 】`);
      lines.forEach((line) => {
        rowNumber += 1;
        const lineTotal = line.unitPrice * line.quantity;
        orderRows.push(
          `${rowNumber}) الصنف: ${line.name}${line.optionLabel && line.optionLabel !== "السعر الأساسي" ? ` — ${line.optionLabel}` : ""}`,
          `   الكمية: ${line.quantity}`,
          `   سعر الوحدة: ${line.unitPrice.toLocaleString("en-US")} ريال`,
          `   إجمالي الصنف: ${lineTotal.toLocaleString("en-US")} ريال`
        );
      });
    });
    const locationLink = customerCoordinates
      ? `https://www.google.com/maps?q=${customerCoordinates.latitude},${customerCoordinates.longitude}`
      : "لم يتم تحديد الإحداثيات؛ يرجى الاعتماد على وصف العنوان المكتوب.";
    const message = [
      "طلب جديد من الموقع الإلكتروني — مطعم بيت المندي",
      "────────────────────",
      `الاسم: ${name}`,
      `رقم العميل: ${phone}`,
      `نوع الطلب: ${orderType}`,
      address ? `ملاحظة العنوان/الاستلام: ${address}` : "",
      customerCoordinates ? `موقع العميل على الخريطة: ${locationLink}` : "",
      "────────────────────",
      "تفاصيل الطلب حسب الأقسام:",
      ...orderRows,
      "────────────────────",
      `الإجمالي الكلي: ${getCartTotal().toLocaleString("en-US")} ريال يمني`,
      notes ? `ملاحظات: ${notes}` : "",
      "رسوم التوصيل - إن وجدت - يتم تأكيدها من المطعم.",
       "يرجى تأكيد الطلب والتوفر وتفاصيل التوصيل."   
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${restaurantWhatsApp}?text=${encodeURIComponent(message)}`;
    if (status) status.textContent = "سيتم فتح واتساب برسالة الطلب. راجع الرسالة ثم اضغط إرسال لتصل إلى المطعم.";
    const whatsappWindow = window.open(whatsappUrl, "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    else window.location.href = whatsappUrl;
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function setupMobileNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    const backdrop = document.getElementById("nav-backdrop");
    if (!toggle || !nav) return;

    const close = () => {
      toggle.classList.remove("is-open");
      nav.classList.remove("is-open");
      backdrop?.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "فتح القائمة");
      document.body.classList.remove("nav-open");
    };

    const open = () => {
      toggle.classList.add("is-open");
      nav.classList.add("is-open");
      backdrop?.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "إغلاق القائمة");
      document.body.classList.add("nav-open");
    };

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const opening = !nav.classList.contains("is-open");
      opening ? open() : close();
    });

    backdrop?.addEventListener("click", close);

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));

    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
        close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && nav.classList.contains("is-open")) {
        close();
      }
    });
  }

  function setupSocialLinks() {
    const socialContainer = document.getElementById("social-links");
    const links = config.socialLinks || {
      facebook: config.facebookUrl || "",
      instagram: config.instagramUrl || ""
    };

    const icons = {
      facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/></svg>',
      whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.85 11.85 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.35-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.13.2 2.1 3.21 5.08 4.5.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.17-1.3.1-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".8" class="social-icon-dot"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 3h3.1c.2 2 1.3 3.5 3.2 4.2v3.2a9 9 0 0 1-3.2-1.1v6.2a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.3a3 3 0 1 0 1.9 2.8V3Z"/></svg>',
      snapchat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8c-2.5 0-4.1 1.9-4.1 4.7 0 .7.1 1.5.2 2.1-.5.4-1.2.6-1.9.6-.5 0-.8.3-.8.7 0 .5.5.8 1.2 1 .6.2 1.1.4 1.1.9 0 1-1.2 2-2.4 2.4-.5.2-.7.5-.5.9.2.4.9.5 1.7.5.5 0 .9.2 1.2.6.5.6 1.6 1 2.9 1.1.4.5.9.7 1.4.7s1-.2 1.4-.7c1.3-.1 2.4-.5 2.9-1.1.3-.4.7-.6 1.2-.6.8 0 1.5-.1 1.7-.5.2-.4 0-.7-.5-.9-1.2-.4-2.4-1.4-2.4-2.4 0-.5.5-.7 1.1-.9.7-.2 1.2-.5 1.2-1 0-.4-.3-.7-.8-.7-.7 0-1.4-.2-1.9-.6.1-.6.2-1.4.2-2.1 0-2.8-1.6-4.7-4.1-4.7Z"/></svg>',
      youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12c0 1.6.2 3.3.5 4.9a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2c.3-1.6.5-3.3.5-4.9s-.2-3.3-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z"/></svg>',
      x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L1.8 2h6.5l4.5 6.6L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg>'
    };

    const platforms = [
      { key: "facebook", name: "فيسبوك", english: "Facebook", first: true },
      { key: "whatsapp", name: "واتساب", english: "WhatsApp" },
      { key: "instagram", name: "إنستغرام", english: "Instagram" },
      { key: "tiktok", name: "تيك توك", english: "TikTok" },
      { key: "snapchat", name: "سناب شات", english: "Snapchat" },
      { key: "youtube", name: "يوتيوب", english: "YouTube" },
      { key: "x", name: "منصة X", english: "X" }
    ];

    if (socialContainer) {
      const activePlatforms = platforms.filter((platform) => {
        const url = String(links[platform.key] || "").trim();
        return /^https?:\/\//i.test(url);
      });

      socialContainer.innerHTML = activePlatforms.map((platform) => {
        const url = String(links[platform.key]).trim();
        const featured = platform.first ? " social-link-featured" : "";
        const note = platform.first ? '<small class="social-link-note">منصتنا التسويقية الأولى</small>' : "";
        return `
          <a class="social-link${featured}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="زيارة حساب بيت المندي على ${escapeHTML(platform.name)}">
            <span class="social-icon-wrap social-icon-${platform.key}">${icons[platform.key]}</span>
            <span class="social-link-copy"><strong>${escapeHTML(platform.name)}</strong><small lang="en" dir="ltr">${escapeHTML(platform.english)}</small>${note}</span>
            <span class="social-link-arrow" aria-hidden="true">↗</span>
          </a>`;
      }).join("");

      const socialArea = socialContainer.closest(".social-area");
      if (socialArea) socialArea.hidden = activePlatforms.length === 0;
    }

    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function setupPhotoFallbacks() {
    document.querySelectorAll("[data-photo]").forEach((container) => {
      // Some sections place data-photo on an outer layout wrapper, while the
      // image visibility styles belong to the inner .photo-frame element.
      const photoFrame = container.matches(".photo-frame")
        ? container
        : container.querySelector(".photo-frame");
      const image = photoFrame?.querySelector("img");
      if (!photoFrame || !image) return;

      const markLoaded = () => {
        photoFrame.classList.add("has-image");
        photoFrame.classList.remove("is-missing");
      };
      const markMissing = () => {
        photoFrame.classList.remove("has-image");
        photoFrame.classList.add("is-missing");
      };

      image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", markMissing, { once: true });

      // Handle images already present in the browser cache.
      if (image.complete) {
        image.naturalWidth > 0 ? markLoaded() : markMissing();
      }
    });
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    elements.forEach((element) => observer.observe(element));
  }

  function setupTopNavigation() {
    document.querySelectorAll('a[href="#top"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function setupStepScrollNavigation() {
    const button = document.getElementById("step-scroll-button");
    if (!button) return;

    // Move in page order through each meaningful page section, then return to the top.
    const steps = [
      { element: document.querySelector(".hero"), name: "الرئيسية" },
      { element: document.querySelector(".intro-strip"), name: "مميزات بيت المندي" },
      { element: document.getElementById("about"), name: "من نحن" },
      { element: document.getElementById("menu"), name: "قائمة الطعام" },
      { element: document.getElementById("offers"), name: "العروض" },
      { element: document.getElementById("facebook-auto-feed"), name: "منشورات فيسبوك" },
      { element: document.getElementById("gallery"), name: "أجواء المطعم" },
      { element: document.getElementById("contact"), name: "تواصل معنا" },
      { element: document.querySelector(".site-footer"), name: "معلومات التواصل" }
    ].filter((step) => step.element);

    const header = document.querySelector(".site-header");
    const icon = button.querySelector(".step-scroll-icon");
    const label = button.querySelector(".step-scroll-label");

    const currentStepIndex = () => {
      const threshold = window.scrollY + (header?.offsetHeight || 0) + 60;
      let currentIndex = -1;
      steps.forEach((step, index) => {
        const absoluteTop = step.element.getBoundingClientRect().top + window.scrollY;
        if (absoluteTop <= threshold) currentIndex = index;
      });
      return currentIndex;
    };

    const isAtPageBottom = () => {
      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      return window.scrollY + window.innerHeight >= documentHeight - 12;
    };

    const updateButton = () => {
      if (isAtPageBottom()) {
        icon.textContent = "↑";
        label.textContent = "العودة إلى الرئيسية";
        button.setAttribute("aria-label", "العودة إلى الصفحة الرئيسية");
        button.title = "العودة إلى الصفحة الرئيسية";
        button.classList.add("is-return-home");
        return;
      }

      button.classList.remove("is-return-home");
      const nextIndex = currentStepIndex() + 1;
      if (nextIndex >= steps.length) {
        icon.textContent = "↓";
        label.textContent = "إلى نهاية الصفحة";
        button.setAttribute("aria-label", "الانتقال إلى نهاية الصفحة");
        button.title = "الانتقال إلى نهاية الصفحة";
      } else {
        const nextName = steps[nextIndex].name;
        icon.textContent = "↓";
        label.textContent = `التالي: ${nextName}`;
        button.setAttribute("aria-label", `الانتقال إلى ${nextName}`);
        button.title = `الانتقال إلى ${nextName}`;
      }
    };

    button.addEventListener("click", () => {
      if (isAtPageBottom()) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        return;
      }

      const nextIndex = currentStepIndex() + 1;
      if (nextIndex >= steps.length) {
        const documentHeight = Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight
        );
        window.scrollTo({ top: documentHeight, left: 0, behavior: "smooth" });
        return;
      }

      const section = steps[nextIndex].element;
      const top = section.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0) - 14;
      window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", updateButton, { passive: true });
    window.addEventListener("resize", updateButton);
    updateButton();
  }

  function setupActiveNavigation() {
    const sections = document.querySelectorAll("main section[id], main section#top");
    const links = document.querySelectorAll(".site-nav .nav-link");
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.id || "top";
        links.forEach((link) => {
          const active = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("is-active", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
  }

  renderCategoryCards();
  setupOrderModal();
  updateOrderCart();
  setupMobileNavigation();
  setupSocialLinks();
  setupPhotoFallbacks();
  setupRevealAnimations();
  setupTopNavigation();
  setupStepScrollNavigation();
  setupActiveNavigation();
})();
