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

  var cta = document.getElementById("desktop-primary-cta");
  if (cta) {
    var ua = navigator.userAgent || "";
    var plat = navigator.platform || "";
    var base = "https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/";
    if (/Windows/i.test(ua) || /Win/i.test(plat)) {
      cta.href = base + "Filo-Setup-1.0.7-windows-x64.exe";
      cta.textContent = "Download for Windows (v1.0.7)";
    } else if (/Macintosh|MacIntel/i.test(ua) || /Mac/i.test(plat)) {
      if (!/iPhone|iPad|iPod/i.test(ua)) {
        cta.href = base + "Filo-1.0.7-macos-universal.dmg";
        cta.textContent = "Download for Mac (v1.0.7)";
      }
    } else if (/Linux/i.test(ua) && !/Android/i.test(ua)) {
      cta.href = base + "Filo-1.0.7-x86_64.AppImage";
      cta.textContent = "Download for Linux (v1.0.7)";
    }
  }
})();
