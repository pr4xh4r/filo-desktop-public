(function () {
  var storageKey = "filo_docs_theme";
  var btn = document.getElementById("theme-toggle");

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
