// (() => {
//   "use strict";
//   const cfg = window.SITE_CONFIG || {};
//   const mount = document.getElementById("facebook-auto-feed");
//   if (!mount) return;
//   const pageUrl = String(cfg.facebookPageUrl || "").trim();
//   const valid = /^https?:\/\/(www\.)?facebook\.com\//i.test(pageUrl) && !/\/share\//i.test(pageUrl);
//   if (!valid) return;

//   const iframeUrl = new URL("https://www.facebook.com/plugins/page.php");
//   iframeUrl.searchParams.set("href", pageUrl);
//   iframeUrl.searchParams.set("tabs", "timeline");
//   iframeUrl.searchParams.set("width", "500");
//   iframeUrl.searchParams.set("height", "700");
//   iframeUrl.searchParams.set("small_header", "false");
//   iframeUrl.searchParams.set("adapt_container_width", "true");
//   iframeUrl.searchParams.set("hide_cover", "false");
//   iframeUrl.searchParams.set("show_facepile", "false");

//   const iframe = document.createElement("iframe");
//   iframe.title = "أحدث منشورات صفحة بيت المندي على فيسبوك";
//   iframe.src = iframeUrl.toString();
//   iframe.loading = "lazy";
//   iframe.referrerPolicy = "strict-origin-when-cross-origin";
//   iframe.allow = "encrypted-media; picture-in-picture; clipboard-write";
//   iframe.setAttribute("scrolling", "no");
//   iframe.setAttribute("frameborder", "0");
//   mount.replaceChildren(iframe);
// })();



(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const mount = document.getElementById("facebook-auto-feed");

  if (!mount) return;

  const pageUrl = String(cfg.facebookPageUrl || "").trim();

  const valid =
    /^https?:\/\/(www\.)?facebook\.com\//i.test(pageUrl) &&
    !/\/share\//i.test(pageUrl);

  if (!valid) return;

  const MIN_WIDTH = 180;
  const MAX_WIDTH = 500;
  const HEIGHT = 700;

  let currentWidth = 0;
  let resizeTimer = null;

  // Calculate the actual available width of the Facebook container.
  function getAvailableWidth() {
    const available = Math.floor(
      mount.getBoundingClientRect().width
    );

    if (!available) return 0;

    return Math.min(
      MAX_WIDTH,
      Math.max(MIN_WIDTH, available)
    );
  }

  // Create Facebook plugin using the calculated width.
  function renderFacebook(width) {
    if (!width || width === currentWidth) return;

    const iframeUrl = new URL(
      "https://www.facebook.com/plugins/page.php"
    );

    iframeUrl.searchParams.set("href", pageUrl);
    iframeUrl.searchParams.set("tabs", "timeline");

    // Important: use the real container width instead of fixed 500px.
    iframeUrl.searchParams.set("width", String(width));

    iframeUrl.searchParams.set("height", String(HEIGHT));
    iframeUrl.searchParams.set("small_header", "false");
    iframeUrl.searchParams.set("adapt_container_width", "true");
    iframeUrl.searchParams.set("hide_cover", "false");
    iframeUrl.searchParams.set("show_facepile", "false");

    const iframe = document.createElement("iframe");

    iframe.title = "أحدث منشورات صفحة بيت المندي على فيسبوك";
    iframe.src = iframeUrl.toString();

    iframe.width = String(width);
    iframe.height = String(HEIGHT);

    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow =
      "encrypted-media; picture-in-picture; clipboard-write";

    iframe.setAttribute("scrolling", "no");
    iframe.setAttribute("frameborder", "0");

    iframe.style.display = "block";
    iframe.style.width = width + "px";
    iframe.style.maxWidth = "100%";
    iframe.style.border = "0";

    // Replace the previous plugin only when its width changes.
    mount.replaceChildren(iframe);

    currentWidth = width;
  }

  // Avoid repeatedly reloading Facebook during resizing.
  function updateFacebook() {
    window.clearTimeout(resizeTimer);

    resizeTimer = window.setTimeout(() => {
      const width = getAvailableWidth();

      if (width && width !== currentWidth) {
        renderFacebook(width);
      }
    }, 250);
  }

  // Initial rendering.
  updateFacebook();

  // Observe actual container changes, including mobile orientation.
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateFacebook);
    observer.observe(mount);
  } else {
    window.addEventListener(
      "resize",
      updateFacebook,
      { passive: true }
    );
  }

})();
