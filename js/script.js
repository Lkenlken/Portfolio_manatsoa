/* ============================================================
   PORTFOLIO — Manantsoa Céline (multipages)
   Interactions partagées
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Année courante ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  function closeMenu() {
    if (nav) nav.classList.remove("open");
    if (menuToggle) {
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Animations d'apparition ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  } else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

    reveals.forEach(function (el, index) {
      el.style.transitionDelay = (index % 3) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* ---------- Barres de progression ---------- */
  const progressBars = document.querySelectorAll(".progress-bar");

  function fillBars() {
    progressBars.forEach(function (bar) {
      bar.style.width = bar.getAttribute("data-width") || "0%";
    });
  }

  if (progressBars.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      fillBars();
    } else {
      const firstCard = progressBars[0].closest(".card") || progressBars[0];
      const barObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          fillBars();
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.25 });
      barObserver.observe(firstCard);
    }
  }

  /* ---------- Formulaire de contact (client e-mail) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !subject || !message) {
        if (status) {
          status.style.color = "#dc2626";
          status.textContent = "Veuillez remplir tous les champs.";
        }
        return;
      }

      const body = "Nom : " + name + "\nE-mail : " + email + "\n\n" + message;
      const mailto = "mailto:manantsoaceline@gmail.com" +
        "?subject=" + encodeURIComponent(subject + " — " + name) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailto;

      if (status) {
        status.style.color = "#16a34a";
        status.textContent = "Votre messagerie va s'ouvrir pour envoyer le message. Merci !";
      }
      form.reset();
    });
  }
})();
