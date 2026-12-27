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
  /* once the name has scrolled away, the button gets a light background so it stays readable over the text */
  var header = document.querySelector(".site-header");
  function onScroll() { document.documentElement.classList.toggle("is-scrolled", window.scrollY > (header ? header.offsetHeight - 10 : 60)); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  closers.forEach(function (c) { c.addEventListener("click", function (e) { e.preventDefault(); close(); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) close();
  });
})();

/* Light/dark switch. The site opens in the light theme; dark is used only when the visitor picks it
   (an inline script in <head> applies the saved choice before the page is drawn). */
(function () {
  var btns = document.querySelectorAll(".theme-btn");
  if (!btns.length) return;
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  function current() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function sync() {
    var dark = current() === "dark";
    var text = dark ? "Switch to light mode" : "Switch to dark mode";
    btns.forEach(function (b) { b.setAttribute("aria-label", text); b.setAttribute("title", text); });
    if (meta) meta.setAttribute("content", dark ? "#1b1416" : "#ffffff");
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      if (next === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
      try { localStorage.setItem("theme", next); } catch (e) {}
      sync();
    });
  });
  sync();
})();

/* Publications: group by year or type, filter, search, BibTeX, downloads of the shown entries */
(function () {
  var list = document.getElementById("pub-list");
  if (!list) return;
  var items = [].slice.call(list.querySelectorAll("li[data-year]"));
  var total = items.length;
  var groups = JSON.parse(list.getAttribute("data-groups"));
  var years = [];
  items.forEach(function (li) { var y = li.getAttribute("data-year"); if (years.indexOf(y) < 0) years.push(y); });
  years.sort(function (a, b) { return b - a; });
  var state = { view: "year", type: "all", words: [] };
  var countEl = document.getElementById("pub-count"), emptyEl = document.getElementById("pub-empty");

  function fold(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  /* Each word of the search must be the beginning of a word of the entry (title, authors, venue, publisher, type) */
  items.forEach(function (li) { li._w = li.getAttribute("data-text").split(" "); });
  function matches(li) {
    if (state.type !== "all" && li.getAttribute("data-group") !== state.type) return false;
    if (!state.words.length) return true;
    return state.words.every(function (q) { return li._w.some(function (w) { return w.indexOf(q) === 0; }); });
  }
  var orig = new WeakMap();
  function highlight(li) {
    ["pt", "pa", "pv"].forEach(function (c) {
      var el = li.querySelector("." + c);
      if (!orig.has(el)) orig.set(el, el.innerHTML);
      el.innerHTML = orig.get(el);
      if (!state.words.length || li.hidden) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var txt = node.nodeValue, out = document.createDocumentFragment(), last = 0, m, re = /[A-Za-z0-9\u00C0-\u024F]+/g, hit = false;
        while ((m = re.exec(txt))) {
          var f = fold(m[0]), len = 0;
          state.words.forEach(function (q) { if (f.indexOf(q) === 0 && q.length > len) len = q.length; });
          if (!len) continue;
          hit = true;
          out.appendChild(document.createTextNode(txt.slice(last, m.index)));
          var mk = document.createElement("mark"); mk.className = "hl"; mk.textContent = m[0].slice(0, len);
          out.appendChild(mk); last = m.index + len;
        }
        if (!hit) return;
        out.appendChild(document.createTextNode(txt.slice(last)));
        node.parentNode.replaceChild(out, node);
      });
    });
  }
  function section(id, title) {
    var s = document.createElement("section"); s.className = "pub-group"; if (id) s.id = id;
    var h = document.createElement("h3"); h.className = "group-h"; h.textContent = title;
    var c = document.createElement("span"); c.className = "gcount"; h.appendChild(c);
    var ol = document.createElement("ol"); ol.className = "pubs";
    s.appendChild(h); s.appendChild(ol); return s;
  }
  function render() {
    var keys = state.view === "year" ? years.map(function (y) { return [y, y]; }) : groups;
    list.innerHTML = "";
    var shown = 0;
    keys.forEach(function (k) {
      var s = section(state.view === "year" ? "y" + k[0] : "t-" + k[0], k[1]);
      var ol = s.querySelector("ol"), n = 0;
      items.forEach(function (li) {
        var inGroup = state.view === "year" ? li.getAttribute("data-year") === k[0] : li.getAttribute("data-group") === k[0];
        if (!inGroup) return;
        var ok = matches(li);
        li.hidden = !ok; if (ok) n++;
        highlight(li);
        ol.appendChild(li);
      });
      s.querySelector(".gcount").textContent = n;
      s.hidden = n === 0; shown += n;
      list.appendChild(s);
    });
    countEl.textContent = shown === total ? "Showing all " + total + " publications" : "Showing " + shown + " of " + total + " publications";
    emptyEl.hidden = shown > 0;
  }

  document.querySelectorAll(".seg button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.view = b.getAttribute("data-view");
      document.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
  });
  document.querySelectorAll(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      state.type = b.getAttribute("data-type");
      document.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
  });
  var q = document.getElementById("pub-q");
  q.addEventListener("input", function () {
    state.words = fold(q.value).split(/[^a-z0-9]+/).filter(Boolean);
    render();
  });

  list.addEventListener("click", function (e) {
    var btn = e.target.closest(".bib-btn");
    if (btn) {
      var box = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      box.hidden = open;
      return;
    }
    var cp = e.target.closest(".bib-copy");
    if (cp) {
      var text = cp.parentNode.querySelector("pre").textContent;
      var done = function () { cp.classList.add("copied"); setTimeout(function () { cp.classList.remove("copied"); }, 1600); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done);
      else { var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } finally { document.body.removeChild(t); } }
    }
  });

  /* When a filter or a search is active, the download contains only the entries shown */
  document.querySelectorAll(".pdl .dl").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var vis = items.filter(function (li) { return !li.hidden; });
      if (vis.length === total) return;
      e.preventDefault();
      var fmt = a.getAttribute("data-fmt"), body, mime;
      if (fmt === "bib") { body = vis.map(function (li) { return li.querySelector(".bib pre").textContent; }).join("\n\n") + "\n"; mime = "application/x-bibtex"; }
      else if (fmt === "ris") { body = vis.map(function (li) { return li.getAttribute("data-ris"); }).join("\n\n") + "\n"; mime = "application/x-research-info-systems"; }
      else { body = "\ufeff" + list.getAttribute("data-csvhead") + "\r\n" + vis.map(function (li) { return li.getAttribute("data-csv"); }).join("\r\n") + "\r\n"; mime = "text/csv"; }
      var url = URL.createObjectURL(new Blob([body], { type: mime + ";charset=utf-8" }));
      var tmp = document.createElement("a"); tmp.href = url; tmp.download = "Bianchini_publications_selection." + fmt;
      document.body.appendChild(tmp); tmp.click(); document.body.removeChild(tmp);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  });

  render();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
