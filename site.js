/* Email box under the envelope icon, and copy buttons (copy icon, check icon once copied). No external code. */
(function () {
  function closeAll(except) {
    document.querySelectorAll(".email-btn[aria-expanded='true']").forEach(function (b) {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      var p = document.getElementById(b.getAttribute("aria-controls"));
      if (p) p.hidden = true;
    });
  }
  document.querySelectorAll(".email-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var pop = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      closeAll(btn);
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      pop.hidden = open;
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".email-wrap")) closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
  var status = document.getElementById("copy-status");
  document.querySelectorAll(".copy-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () {
        b.classList.add("copied");
        b.setAttribute("title", "Copied");
        if (status) status.textContent = "Email address copied";
        setTimeout(function () {
          b.classList.remove("copied");
          b.setAttribute("title", "Copy email address");
          if (status) status.textContent = "";
        }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var t = document.createElement("textarea");
        t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } finally { document.body.removeChild(t); }
      }
    });
  });
})();

/* Side menu. Without JavaScript it still opens through the #drawer anchor (CSS :target). */
(function () {
  var drawer = document.getElementById("drawer");
  var btn = document.querySelector(".menu-btn");
  if (!drawer || !btn) return;
  var closers = document.querySelectorAll(".drawer-close, .drawer-overlay");
  function open() {
    drawer.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var first = drawer.querySelector(".drawer > a[href$='.html']");
    setTimeout(function () { (drawer.querySelector("a[aria-current]") || first).focus(); }, 50);
  }
  function close() {
    drawer.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    btn.focus();
  }
  btn.addEventListener("click", function (e) { e.preventDefault(); open(); });
  closers.forEach(function (c) { c.addEventListener("click", function (e) { e.preventDefault(); close(); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) close();
  });
})();

/* Light/dark switch. The page starts in the theme saved by the visitor, otherwise the device setting
   (an inline script in <head> applies the saved choice before the page is drawn). */
(function () {
  var btn = document.querySelector(".theme-btn");
  if (!btn) return;
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function current() {
    var t = root.getAttribute("data-theme");
    if (t === "dark" || t === "light") return t;
    return mq && mq.matches ? "dark" : "light";
  }
  function label() {
    var next = current() === "dark" ? "light" : "dark";
    var text = "Switch to " + next + " mode";
    btn.setAttribute("aria-label", text);
    btn.setAttribute("title", text);
  }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  if (mq && mq.addEventListener) mq.addEventListener("change", label);
  label();
})();
