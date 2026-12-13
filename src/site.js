/* ==========================================================================
   Brecha Informada · Mejoras globales de navegación, lectura y accesibilidad
   ========================================================================== */
(function () {
  "use strict";

  // 1. Menús desplegables accesibles (táctil, teclado, aria-expanded y Escape)
  var dropdowns = document.querySelectorAll(".nav-item-dropdown");

  function closeAllDropdowns(except) {
    dropdowns.forEach(function (dd) {
      if (dd !== except) {
        dd.classList.remove("is-open");
        var btn = dd.querySelector(".nav-dropdown-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdowns.forEach(function (dd) {
    var trigger = dd.querySelector(".nav-dropdown-trigger");
    if (!trigger) return;
    trigger.setAttribute("aria-haspopup", "true");
    trigger.setAttribute("aria-expanded", "false");

    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var willOpen = !dd.classList.contains("is-open");
      closeAllDropdowns(dd);
      dd.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item-dropdown")) {
      closeAllDropdowns(null);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns(null);
    }
  });

  // 2. Barra de progreso de lectura (solo en páginas extensas)
  var hasToc =
    document.querySelector(".iso-toc-list") ||
    document.querySelector(".toc-list");

  var progressBar = null;
  if (hasToc) {
    progressBar = document.createElement("div");
    progressBar.className = "reading-progress-bar";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);
  }

  // 3. Botón flotante "Volver arriba"
  var backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "back-to-top";
  backBtn.setAttribute("aria-label", "Volver arriba");
  backBtn.setAttribute("title", "Volver arriba");
  backBtn.innerHTML = "&#8593;";
  backBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backBtn);

  // 4. Scroll-spy para índices laterales (.iso-toc-link / .toc-link)
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.iso-toc-link[href^="#"], .toc-link[href^="#"]')
  );
  var tocTargets = tocLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      return target ? { link: link, target: target } : null;
    })
    .filter(Boolean);

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var scrollTop =
        window.pageYOffset || document.documentElement.scrollTop || 0;
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar && docHeight > 0) {
        var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = pct.toFixed(1) + "%";
      }

      if (scrollTop > 420) {
        backBtn.classList.add("is-visible");
      } else {
        backBtn.classList.remove("is-visible");
      }

      if (tocTargets.length > 0) {
        var offset = scrollTop + 140;
        var current = tocTargets[0];
        for (var i = 0; i < tocTargets.length; i++) {
          if (tocTargets[i].target.offsetTop <= offset) {
            current = tocTargets[i];
          }
        }
        tocTargets.forEach(function (item) {
          item.link.classList.toggle("active", item === current);
        });
      }

      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 5. Recordar preferencia de enfoque (Especialista / Ejecutivo / Ambos)
  var STORAGE_KEY = "bi_reading_mode";
  var modeButtons = document.querySelectorAll(
    ".mode-btn[data-set-mode], .audience-btn[data-mode]"
  );

  if (modeButtons.length > 0) {
    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode =
          btn.getAttribute("data-set-mode") || btn.getAttribute("data-mode");
        if (mode) {
          try {
            window.localStorage.setItem(STORAGE_KEY, mode);
          } catch (err) {
            // Ignorar si el navegador bloquea storage
          }
        }
      });
    });

    try {
      var savedMode = window.localStorage.getItem(STORAGE_KEY);
      if (savedMode) {
        var match = document.querySelector(
          '.mode-btn[data-set-mode="' +
            savedMode +
            '"], .audience-btn[data-mode="' +
            savedMode +
            '"]'
        );
        if (match && !match.classList.contains("active")) {
          match.click();
        }
      }
    } catch (err) {
      // Ignorar si el navegador bloquea storage
    }
  }
})();
