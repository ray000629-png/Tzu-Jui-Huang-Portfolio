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

/* Photo lightbox: opens a photo on a near-black backdrop, never larger than its pixel width.
   Esc or a click on the backdrop closes it; arrow keys and swipes move within the page. */
(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll(".ph-link"));
  if (!links.length) return;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-btn lb-close" type="button" aria-label="Close">×</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">‹</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next photo">›</button>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var cap = box.querySelector("figcaption");
  var btnClose = box.querySelector(".lb-close");
  var current = -1;

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector("img");
    var figcap = link.parentNode.querySelector("figcaption");
    img.src = link.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    img.style.maxWidth = "min(100%, " + link.getAttribute("data-w") + "px)";
    cap.textContent = figcap ? figcap.textContent : "";
    cap.hidden = !figcap;
  }

  function open(i) {
    show(i);
    box.hidden = false;
    document.body.classList.add("lb-open");
    btnClose.focus();
  }

  function close() {
    if (box.hidden) return;
    box.hidden = true;
    document.body.classList.remove("lb-open");
    img.removeAttribute("src");
    links[current].focus();
  }

  links.forEach(function (link, i) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      open(i);
    });
  });

  box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(current - 1); });
  box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(current + 1); });
  btnClose.addEventListener("click", function (e) { e.stopPropagation(); close(); });
  box.addEventListener("click", close);

  document.addEventListener("keydown", function (event) {
    if (box.hidden) return;
    if (event.key === "Escape") { close(); }
    else if (event.key === "ArrowLeft") { show(current - 1); }
    else if (event.key === "ArrowRight") { show(current + 1); }
    else if (event.key === "Tab") {
      // Keep focus inside the viewer
      var f = box.querySelectorAll("button");
      var first = f[0], last = f[f.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  var startX = null;
  box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

/* SF district explorer: switch the type of day and pick a district.
   The full results table stays on the page for readers without JavaScript. */
(function () {
  "use strict";

  var root = document.querySelector("[data-explorer]");
  if (!root) return;
  var data = JSON.parse(root.querySelector(".explorer-data").textContent);
  var list = root.querySelector(".bars");
  var summary = root.querySelector(".explorer-summary");
  var labels = { all: "all days", rainy: "rainy days", hot: "hot days (80°F or more)", high311: "high-311 days" };
  var type = "all";
  var selected = "Tenderloin";

  function rate(d) { return type === "all" ? d.all_days_rate : d[type + "_rate"]; }
  function fmt(n) { return n.toFixed(3); }
  function signed(p) { return (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p).toFixed(1) + "%"; }

  function describe(d) {
    var sorted = data.slice().sort(function (a, b) { return rate(b) - rate(a); });
    var rank = sorted.indexOf(d) + 1;
    if (type === "all") {
      return d.district + " averaged " + fmt(d.all_days_rate) + " reported incidents per 1,000 residents a day, " +
        (rank === 1 ? "the highest" : "number " + rank) + " of the ten districts.";
    }
    var pct = d[type + "_pct"];
    var dir = pct > 0 ? "higher than" : pct < 0 ? "lower than" : "the same as";
    return "On " + labels[type] + ", " + d.district + " averaged " + fmt(d[type + "_rate"]) +
      " per 1,000 residents a day, " + Math.abs(pct).toFixed(1) + "% " + dir + " on its other days (" +
      fmt(d[type + "_other_rate"]) + ").";
  }

  function render() {
    var sorted = data.slice().sort(function (a, b) { return rate(b) - rate(a); });
    var max = Math.max.apply(null, data.map(function (d) { return d.all_days_rate; }).concat(sorted.map(rate)));
    list.innerHTML = "";
    sorted.forEach(function (d) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bar-row";
      btn.setAttribute("aria-pressed", String(d.district === selected));
      var pct = type === "all" ? null : d[type + "_pct"];
      btn.innerHTML =
        '<span class="bar-name">' + d.district + "</span>" +
        '<span class="bar-track"><span class="bar-fill" style="width:' + (rate(d) / max * 100).toFixed(1) + '%"></span></span>' +
        '<span class="bar-value">' + fmt(rate(d)) + "</span>" +
        (pct === null ? "" : '<span class="bar-pct ' + (pct > 0 ? "up" : "down") + '">' + signed(pct) + "</span>");
      btn.setAttribute("aria-label", d.district + ": " + fmt(rate(d)) + " per 1,000 residents a day" +
        (pct === null ? "" : ", " + signed(pct) + " versus its other days"));
      btn.addEventListener("click", function () { selected = d.district; render(); });
      li.appendChild(btn);
      list.appendChild(li);
    });
    root.classList.toggle("has-pct", type !== "all");
    var current = data.filter(function (d) { return d.district === selected; })[0];
    summary.textContent = describe(current);
  }

  root.querySelectorAll('input[name="daytype"]').forEach(function (input) {
    input.addEventListener("change", function () { type = input.value; render(); });
  });

  root.hidden = false;
  render();
})();

/* "My path" timeline: one step open at a time. Without JavaScript every step stays open. */
(function () {
  "use strict";

  var path = document.querySelector("[data-path]");
  if (!path) return;
  var toggles = Array.prototype.slice.call(path.querySelectorAll(".path-toggle"));

  function open(target) {
    toggles.forEach(function (t) {
      var on = t === target;
      t.setAttribute("aria-expanded", String(on));
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      t.parentNode.classList.toggle("is-open", on);
    });
  }

  toggles.forEach(function (t) {
    t.addEventListener("click", function () {
      if (t.getAttribute("aria-expanded") === "true") {
        t.setAttribute("aria-expanded", "false");
        document.getElementById(t.getAttribute("aria-controls")).hidden = true;
        t.parentNode.classList.remove("is-open");
      } else {
        open(t);
      }
    });
  });

  open(toggles[toggles.length - 1]);
})();

/* "Say hello" pop-up: greets in my four languages, then offers ways to get in touch.
   Without JavaScript the button is a plain link to the contact section. */
(function () {
  "use strict";

  var trigger = document.querySelector("[data-hello]");
  var pop = document.getElementById("hello-pop");
  if (!trigger || !pop) return;

  var word = pop.querySelector(".hello-word");
  var label = pop.querySelector(".hello-lang");
  var langs = Array.prototype.slice.call(pop.querySelectorAll(".hello-langs button"));
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var index = 0;
  var timer = null;

  function show(i) {
    index = i;
    var b = langs[i];
    word.innerHTML = "";
    var span = document.createElement("span");
    span.lang = b.getAttribute("data-lang");
    span.textContent = b.getAttribute("data-word");
    word.appendChild(span);
    label.textContent = b.textContent;
    langs.forEach(function (x, j) { x.setAttribute("aria-pressed", String(j === i)); });
  }

  function stopCycle() { if (timer) { clearInterval(timer); timer = null; } }

  function startCycle() {
    stopCycle();
    if (still) return;
    timer = setInterval(function () { show((index + 1) % langs.length); }, 1500);
  }

  function place() {
    var parent = pop.offsetParent || pop.parentElement;
    var maxLeft = Math.max(0, parent.clientWidth - pop.offsetWidth);
    var left = Math.min(trigger.offsetLeft, maxLeft);
    pop.style.top = (trigger.offsetTop + trigger.offsetHeight + 14) + "px";
    pop.style.left = left + "px";
    pop.style.setProperty("--arrow", Math.max(16, trigger.offsetLeft - left + trigger.offsetWidth / 2 - 6) + "px");
  }

  function open() {
    pop.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    place();
    show(0);
    startCycle();
    pop.focus();
  }

  function close(returnFocus) {
    if (pop.hidden) return;
    pop.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    stopCycle();
    if (returnFocus) trigger.focus();
  }

  trigger.setAttribute("aria-expanded", "false");
  trigger.addEventListener("click", function (event) {
    event.preventDefault();
    if (pop.hidden) open(); else close(true);
  });

  langs.forEach(function (b, i) {
    b.addEventListener("click", function () { stopCycle(); show(i); });
  });

  pop.querySelector(".hello-close").addEventListener("click", function () { close(true); });
  pop.querySelector(".hello-more").addEventListener("click", function () { close(false); });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close(true);
  });

  document.addEventListener("click", function (event) {
    if (!pop.hidden && !pop.contains(event.target) && event.target !== trigger) close(false);
  });

  window.addEventListener("resize", function () { if (!pop.hidden) place(); });
})();
