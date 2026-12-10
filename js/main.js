/* Qingyu Wu — personal website interactions
   CSI205TC Networking and Distributed Computing · Question 2

   Vanilla JavaScript only. Everything here is a progressive enhancement:
   without JS the page still navigates, reads and scrolls normally, and the
   theme toggle / back-to-top button stay hidden. */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var THEME_KEY = "theme";

  function motionIsReduced() {
    return !!(prefersReducedMotion && prefersReducedMotion.matches);
  }

  /* Theme ---------------------------------------------------------------- */
  var toggle = document.getElementById("theme-toggle");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncToggle(theme) {
    if (!toggle) return;
    var dark = theme === "dark";
    var label = dark ? "Switch to light theme" : "Switch to dark theme";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    syncToggle(theme);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#0c141b" : "#f6f8fa");
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (error) {
        /* Storage can be unavailable (private mode, file URLs); ignore. */
      }
    }
  }

  applyTheme(currentTheme(), false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* Follow the OS preference live until the visitor makes an explicit choice. */
  if (window.matchMedia) {
    var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    var onColorSchemeChange = function (event) {
      var saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (error) {
        saved = null;
      }
      if (saved !== "light" && saved !== "dark") {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };

    if (colorScheme.addEventListener) {
      colorScheme.addEventListener("change", onColorSchemeChange);
    } else if (colorScheme.addListener) {
      colorScheme.addListener(onColorSchemeChange);
    }
  }

  /* Smooth scrolling for in-page links ----------------------------------- */
  var header = document.querySelector(".site-header");

  function scrollToElement(target) {
    var offset = header ? header.getBoundingClientRect().height + 10 : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: top, behavior: motionIsReduced() ? "auto" : "smooth" });
    } else {
      window.scrollTo(0, top);
    }

    var focusTarget = target.querySelector("h1, h2") || target;
    if (!focusTarget.hasAttribute("tabindex")) {
      focusTarget.setAttribute("tabindex", "-1");
    }
    focusTarget.focus({ preventScroll: true });
  }

  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest
      ? event.target.closest('a[href^="#"]')
      : null;

    if (!link || link.classList.contains("skip-link")) return;

    var hash = link.getAttribute("href");
    if (!hash) return;

    if (hash === "#") {
      /* Project cards use "#" as a placeholder; do not jump the page. */
      event.preventDefault();
      return;
    }

    var target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    scrollToElement(target);

    if (window.history && window.history.pushState) {
      window.history.pushState(null, "", hash);
    } else {
      window.location.hash = hash;
    }
  });

  /* Scroll-spy using IntersectionObserver --------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"]')
  );
  var sectionsById = {};

  navLinks.forEach(function (link) {
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    var section = id ? document.getElementById(id) : null;
    if (section) sectionsById[id] = section;
  });

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    Object.keys(sectionsById).forEach(function (id) {
      spy.observe(sectionsById[id]);
    });
  }

  /* Back-to-top button ----------------------------------------------------- */
  var toTop = document.getElementById("to-top");
  var ticking = false;

  function updateToTop() {
    ticking = false;
    if (!toTop) return;
    toTop.classList.toggle("is-visible", window.pageYOffset > 420);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(updateToTop);
      } else {
        updateToTop();
      }
    },
    { passive: true }
  );

  if (toTop) {
    toTop.addEventListener("click", function () {
      if (typeof window.scrollTo === "function") {
        window.scrollTo({ top: 0, behavior: motionIsReduced() ? "auto" : "smooth" });
      } else {
        window.scrollTo(0, 0);
      }

      var brand = document.querySelector(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  updateToTop();

  /* Copyright year --------------------------------------------------------- */
  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (node) {
    node.textContent = year;
  });
})();
