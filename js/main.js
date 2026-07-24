(function () {
  "use strict";

  // Header shrink/border on scroll
  var header = document.getElementById("siteHeader");
  var setHeaderHeightVar = function () {
    if (header) {
      document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
    }
  };
  var onScroll = function () {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
    setHeaderHeightVar();
  };
  if (header) {
    document.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", setHeaderHeightVar);
    onScroll();
  }

  // Mobile nav toggle
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  var mobileCta = document.querySelector(".mobile-cta");
  var navCta = document.querySelector(".nav-cta");

  var closeNav = function () {
    document.body.classList.remove("nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Menüyü aç");
    }
    if (mobileCta && navCta && mobileCta.parentElement !== navCta) {
      navCta.insertBefore(mobileCta, navToggle);
    }
  };

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
      if (isOpen && navLinks && mobileCta) {
        navLinks.appendChild(mobileCta);
      } else {
        closeNav();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
      closeNav();
    }
  });

  document.querySelectorAll(".nav-links a, .nav-cta .btn-ghost").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  // Scroll-reveal
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
