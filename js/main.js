
/* ==========================================
   SPACECORE
   Main JavaScript Engine
   OCTANE DEMONS | 2026
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // ACTIVE NAVIGATION
  const currentPage = window.location.pathname.split("/").pop();

  document.querySelectorAll(".main-nav a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (
      linkPage === currentPage ||
      (currentPage === "" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    }
  });

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".section-heading, .unit-card, .application-card, .stat, .project-info-grid > div, .team-credit, .lab-banner"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // SMOOTH INTERNAL NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // STATISTIC COUNTER ANIMATION
  const counters = document.querySelectorAll(".stat strong");

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.textContent.trim());

        if (!Number.isFinite(target) || target <= 0) {
          observer.unobserve(element);
          return;
        }

        const duration = 1200;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 3);

          element.textContent = String(
            Math.floor(target * eased)
          ).padStart(2, "0");

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            element.textContent = String(target).padStart(2, "0");
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(element);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => {
    if (counter.textContent.trim() !== "∞") {
      counterObserver.observe(counter);
    }
  });

  // HEADER SCROLL EFFECT
  const header = document.querySelector(".site-header");

  if (header) {
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
      },
      { passive: true }
    );
  }

  // FOOTER CURRENT YEAR
  const copyright = document.querySelector(".footer-bottom span");

  if (copyright) {
    copyright.textContent = `© ${new Date().getFullYear()} SPACECORE`;
  }

  console.log(
    "%c SPACECORE SYSTEM ONLINE ",
    "background:#101629;color:#61e1ed;font-size:16px;padding:10px;font-weight:bold;"
  );

  console.log(
    "%c OCTANE DEMONS | ENGINEERING MATHEMATICS",
    "color:#9a7bff;font-size:11px;"
  );

});
