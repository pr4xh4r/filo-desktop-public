(function () {
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-nav-drawer");

  if (window.__filoSyncThemeUi) {
    window.__filoSyncThemeUi();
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

  if (window.matchMedia && window.__filoApplyTheme) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) {
      mq.addEventListener("change", function (e) {
        var manual = null;
        try {
          manual = localStorage.getItem("filo_docs_theme");
        } catch (_) {}
        if (manual !== "dark" && manual !== "light") {
          window.__filoApplyTheme(e.matches ? "dark" : "light", false);
        }
      });
    }
  }
})();
