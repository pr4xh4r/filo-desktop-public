(function () {
  var storageKey = "filo_docs_theme";
  var btn = document.getElementById("theme-toggle");
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-nav-drawer");
  var themeMeta = document.getElementById("theme-color-meta");

  function getPreferred() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#000000" : "#f2f2f7");
    }
  }

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
  }

  var saved = null;
  try {
    saved = localStorage.getItem(storageKey);
  } catch (_) {}
  apply(saved === "dark" || saved === "light" ? saved : getPreferred());

  if (btn) {
    btn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {}
      apply(next);
    });
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("click", function (e) {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 720 && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) {
      mq.addEventListener("change", function (e) {
        var manual = null;
        try {
          manual = localStorage.getItem(storageKey);
        } catch (_) {}
        if (manual !== "dark" && manual !== "light") {
          apply(e.matches ? "dark" : "light");
        }
      });
    }
  }
})();
