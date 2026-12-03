(() => {
  "use strict";

  const root = document.getElementById("promotions-carousel");
  if (!root) return;

  const settings = window.PROMOTIONS_SETTINGS || {};
  const slides = (Array.isArray(window.PROMOTIONS_DATA) ? window.PROMOTIONS_DATA : [])
    .filter((item) => item && item.enabled !== false && item.title && item.image);

  if (!slides.length) {
    root.hidden = true;
    return;
  }

  const track = root.querySelector("#promotion-slides");
  const dots = root.querySelector("#promotion-dots");
  const previous = root.querySelector("[data-promotion-prev]");
  const next = root.querySelector("[data-promotion-next]");
  const counter = root.querySelector("#promotion-counter");
  if (!track || !dots || !previous || !next) {
  console.error("تعذر تشغيل شريط العروض: بعض عناصر HTML غير موجودة.");
  return;
}
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = Math.max(2500, Number(settings.interval) || 5200);
  let activeIndex = 0;
  let timer = null;

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);


  function render() {
    track.innerHTML = slides.map((item, index) => `
      <article class="promo-slide${index === activeIndex ? " is-active" : ""}" aria-hidden="${index !== activeIndex}">
        <div class="promo-slide-image">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)} - من عروض مطعم بيت المندي" loading="${index === activeIndex ? "eager" : "lazy"}" decoding="async">
          <button class="promo-slide-button" type="button"
            data-promo-order="${escapeHTML(item.id || index)}"
            aria-label="${escapeHTML(item.buttonText || "اطلب الآن")} - ${escapeHTML(item.title)}">
            ${escapeHTML(item.buttonText || "اطلب الآن")}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>`).join("");

    dots.innerHTML = slides.map((item, index) => `
      <button class="promo-dot${index === activeIndex ? " is-active" : ""}" type="button"
        data-promotion-index="${index}" aria-label="عرض الشريحة ${index + 1}"
        aria-current="${index === activeIndex ? "true" : "false"}"></button>`).join("");

    dots.querySelectorAll("[data-promotion-index]").forEach((button) => {
      button.addEventListener("click", () => show(Number(button.dataset.promotionIndex)));
    });

    track.querySelectorAll("[data-promo-order]").forEach((button) => {
      button.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("bait:open-offer-order", {
          detail: { promotionId: button.dataset.promoOrder }
        }));
      });
    });

    if (counter) counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    root.setAttribute("aria-label", `العروض المصورة، الشريحة ${activeIndex + 1} من ${slides.length}`);
    previous.disabled = slides.length < 2;
    next.disabled = slides.length < 2;
  }

  function show(index) {
    activeIndex = (index + slides.length) % slides.length;
    render();
  }

  function stopAutoplay() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function startAutoplay() {
    stopAutoplay();
    if (settings.autoplay === false || reducedMotion || slides.length < 2) return;
    timer = window.setInterval(() => show(activeIndex + 1), interval);
  }

  previous.addEventListener("click", () => { show(activeIndex - 1); startAutoplay(); });
  next.addEventListener("click", () => { show(activeIndex + 1); startAutoplay(); });
  root.addEventListener("mouseenter", stopAutoplay);
  root.addEventListener("mouseleave", startAutoplay);
  root.addEventListener("focusin", stopAutoplay);
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden ? stopAutoplay() : startAutoplay();
  });

  render();
  startAutoplay();
})();

/* =========================================
   تدوير صور أجواء المطعم مع وصف خارج الصورة وزر حجز واتساب
   النص لا يوضع فوق الصورة حتى تبقى الصورة ظاهرة بالكامل.
========================================= */
(() => {
  "use strict";

  const frame = document.querySelector("#gallery .gallery-photo-main.photo-frame[data-photo]");
  const image = frame?.querySelector("img");
  const photos = (Array.isArray(window.ATMOSPHERE_DATA) ? window.ATMOSPHERE_DATA : [])
    .filter((item) => item && item.enabled !== false && typeof item.image === "string" && item.image.trim());
  const titleNode = document.getElementById("gallery-space-title");
  const descriptionNode = document.getElementById("gallery-space-description");
  const reserveLink = document.getElementById("gallery-reserve-link");
  const bookingModal = document.getElementById("gallery-booking-modal");
  const bookingForm = document.getElementById("gallery-booking-form");
  const bookingHallFields = document.getElementById("booking-hall-fields");
  const bookingTableNote = document.getElementById("booking-table-note");
  const bookingDialogTitle = document.getElementById("booking-dialog-title");
  const bookingDialogDescription = document.getElementById("booking-dialog-description");
  const bookingDate = document.getElementById("booking-date");
  const previousButton = document.getElementById("gallery-photo-prev");
  const nextButton = document.getElementById("gallery-photo-next");
  const counterNode = document.getElementById("gallery-photo-counter");
  const controls = document.querySelector(".gallery-slider-controls");

  if (!frame || !image || !photos.length) return;

  const settings = window.ATMOSPHERE_SETTINGS || {};
  const siteConfig = window.SITE_CONFIG || {};
  const interval = Math.max(2500, Number(settings.interval) || 5200);
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restaurantWhatsApp = String(siteConfig.orderWhatsAppNumber || (siteConfig.phoneNumbers || [])[0] || "+967775577200").replace(/\D/g, "");

  const currentSource = new URL(image.getAttribute("src"), document.baseURI).href;
  let currentIndex = photos.findIndex((item) => new URL(item.image, document.baseURI).href === currentSource);
  if (currentIndex < 0) currentIndex = 0;

  let timer = null;
  let switching = false;

  function updateGalleryDetails() {
    const photo = photos[currentIndex];
    if (!photo) return;
    const title = photo.title || photo.alt || "أجواء بيت المندي";
    if (titleNode) titleNode.textContent = title;
    if (descriptionNode) descriptionNode.textContent = photo.description || photo.alt || "مساحة من مساحات مطعم بيت المندي.";
    if (reserveLink) {
      reserveLink.dataset.bookingType = photo.bookingType === "hall" ? "hall" : "table";
      reserveLink.setAttribute("aria-label", `ابدأ طلب حجز ${title}`);
      reserveLink.innerHTML = `${photo.bookingType === "hall" ? "اطلب حجز الصالة" : "احجز طاولة"} <span aria-hidden="true">↗</span>`;
    }
    if (counterNode) counterNode.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    if (previousButton) previousButton.disabled = photos.length < 2;
    if (nextButton) nextButton.disabled = photos.length < 2;
  }

  function escapeGalleryText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function openBookingForm() {
    if (!bookingModal || !bookingForm) return;
    const photo = photos[currentIndex] || {};
    const isHall = photo.bookingType === "hall";
    bookingForm.reset();
    if (bookingHallFields) bookingHallFields.hidden = !isHall;
    if (bookingTableNote) bookingTableNote.hidden = isHall;
    const eventSelect = bookingForm.elements.bookingEvent;
    if (eventSelect) eventSelect.required = isHall;
    if (bookingDialogTitle) bookingDialogTitle.textContent = isHall ? "طلب حجز صالة كبار الضيوف" : "طلب حجز طاولة";
    if (bookingDialogDescription) bookingDialogDescription.textContent = isHall
      ? "أدخل بياناتك ونوع المناسبة وتفاصيلها. طلبك هو لحجز الصالة بالكامل، وسيتم تأكيد التوفر مع الإدارة."
      : "أدخل بياناتك وموعد الزيارة وعدد الأشخاص. هذا الحجز للطاولة أو الطاولات وليس للصالة بالكامل.";
    if (bookingDate) {
      const today = new Date();
      const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      bookingDate.min = localToday;
    }
    bookingModal.hidden = false;
    document.body.classList.add("booking-open");
    bookingForm.elements.bookingName?.focus();
  }

  function closeBookingForm() {
    if (!bookingModal) return;
    bookingModal.hidden = true;
    document.body.classList.remove("booking-open");
  }

  reserveLink?.addEventListener("click", openBookingForm);
  bookingModal?.querySelectorAll("[data-booking-close]").forEach((button) => button.addEventListener("click", closeBookingForm));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bookingModal && !bookingModal.hidden) closeBookingForm();
  });
  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const photo = photos[currentIndex] || {};
    const data = new FormData(bookingForm);
    const isHall = photo.bookingType === "hall";
    const name = String(data.get("bookingName") || "").trim();
    const phone = String(data.get("bookingPhone") || "").trim();
    const date = String(data.get("bookingDate") || "");
    const time = String(data.get("bookingTime") || "");
    const people = String(data.get("bookingPeople") || "");
    const phoneDigits = phone.replace(/\D/g, "");
    const status = document.getElementById("booking-send-status");
    if (name.length < 2 || phoneDigits.length < 7 || !date || !time || !people || (isHall && !data.get("bookingEvent"))) {
      if (status) status.textContent = "يرجى استكمال جميع الحقول المطلوبة قبل المتابعة.";
      return;
    }
    const message = [
      "السلام عليكم، أرغب في تقديم طلب حجز في مطعم بيت المندي.",
      `نوع الحجز: ${isHall ? "حجز صالة كبار الضيوف بالكامل" : "حجز طاولة / طاولات"}`,
      `المكان: ${photo.title || photo.alt || "أجواء المطعم"}`,
      `الاسم: ${name}`,
      `رقم التواصل: ${phone}`,
      `تاريخ الحجز: ${date}`,
      `وقت الحجز: ${time}`,
      `عدد الأشخاص: ${people}`,
      isHall ? `نوع المناسبة: ${String(data.get("bookingEvent") || "")}` : "",
      isHall && String(data.get("bookingEventDetails") || "").trim() ? `تفاصيل المناسبة ومتطلبات الصالة: ${String(data.get("bookingEventDetails")).trim()}` : "",
      "يرجى تأكيد التوفر والتكلفة وأي تفاصيل إضافية قبل اعتماد الحجز."
    ].filter(Boolean).join("\n");
    const url = `https://wa.me/${restaurantWhatsApp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null; else window.location.href = url;
    if (status) status.textContent = "تم تجهيز رسالة الحجز. راجعها في واتساب واضغط إرسال لإيصالها للمطعم.";
  });

  function stopAutoplay() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  }

  function showPhoto(targetIndex) {
    if (switching || photos.length < 2) return;
    const nextIndex = (targetIndex + photos.length) % photos.length;
    if (nextIndex === currentIndex) return;

    switching = true;
    const photo = photos[nextIndex];
    const preloaded = new Image();

    preloaded.onload = () => {
      image.style.opacity = "0";
      window.setTimeout(() => {
        currentIndex = nextIndex;
        image.src = photo.image;
        image.alt = photo.alt || photo.title || "صورة من أجواء بيت المندي";
        frame.classList.remove("is-missing");
        frame.classList.add("has-image");
        updateGalleryDetails();
        window.requestAnimationFrame(() => {
          image.style.opacity = "";
          switching = false;
        });
      }, 180);
    };

    preloaded.onerror = () => {
      console.warn("تعذر تحميل صورة أجواء المطعم:", photo.image);
      switching = false;
    };
    preloaded.src = photo.image;
  }

  function startAutoplay() {
    stopAutoplay();
    if (settings.autoplay === false || reducedMotion || photos.length < 2 || document.hidden) return;
    timer = window.setInterval(() => showPhoto(currentIndex + 1), interval);
  }

  function moveManually(direction) {
    // Pause the automatic rotation while the customer is interacting with the controls.
    // It resumes after the pointer leaves the controls or keyboard focus moves away.
    stopAutoplay();
    showPhoto(currentIndex + direction);
  }

  previousButton?.addEventListener("click", () => moveManually(-1));
  nextButton?.addEventListener("click", () => moveManually(1));
  controls?.addEventListener("mouseenter", stopAutoplay);
  controls?.addEventListener("mouseleave", startAutoplay);
  controls?.addEventListener("focusin", stopAutoplay);
  controls?.addEventListener("focusout", (event) => {
    if (!controls.contains(event.relatedTarget)) startAutoplay();
  });
  frame.addEventListener("mouseenter", stopAutoplay);
  frame.addEventListener("mouseleave", startAutoplay);
  document.addEventListener("visibilitychange", () => {
    document.hidden ? stopAutoplay() : startAutoplay();
  });

  updateGalleryDetails();
  startAutoplay();
})();
