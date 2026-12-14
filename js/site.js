/* Tzu-Jui (Ray) Huang — Portfolio: mobile navigation */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close on Esc and return focus to the toggle
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when a nav link is chosen
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  // Close when clicking outside the header
  document.addEventListener("click", function (event) {
    if (toggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
      setOpen(false);
    }
  });

  // Reset when resizing up to the desktop layout
  var desktop = window.matchMedia("(min-width: 768px)");
  var onChange = function (mq) { if (mq.matches) setOpen(false); };
  if (desktop.addEventListener) desktop.addEventListener("change", onChange);
  else if (desktop.addListener) desktop.addListener(onChange);
})();
