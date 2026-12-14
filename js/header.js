(function initHeader() {
    const header = document.querySelector("header");
    const spacex = document.querySelector(".spaceX");
    const headerLinks = document.querySelector(".headerLinks");
  
    if (!header) return;
  
    const HEADER_OFFSET_MULTIPLIER = 1.18;
  
    // Cień po wyjechaniu ze szczytu strony
    if (spacex) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          header.classList.toggle(
            "headerShadow",
            !entry.isIntersecting
          );
        },
        {
          threshold: 0,
        }
      );
  
      observer.observe(spacex);
    }
  
    // Dynamiczny odstęp pod fixed header
    function updatePadding() {
      if (!spacex) return;
  
      const headerHeight = header.offsetHeight;
  
      spacex.style.paddingTop =
        `${headerHeight * HEADER_OFFSET_MULTIPLIER}px`;
    }
  
    // Mobile menu
    window.toggleMenu = function () {
      if (!headerLinks) return;
  
      headerLinks.classList.toggle("show");
  
      // jeśli rozwinięcie menu zmienia wysokość headera
      requestAnimationFrame(updatePadding);
    };
  
    // Escape zamyka menu na telefonie i oddaje fokus przyciskowi
    document.addEventListener("keydown", function (e) {
      const toggle = document.getElementById("menuToggle");
      if (e.key !== "Escape" || !toggle || !headerLinks?.classList.contains("show")) return;
      toggle.click();
      toggle.focus();
    });

    // Przy nawigacji Tabem element z fokusem nie zostaje pod przyklejonym nagłówkiem
    let tabbing = false;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") tabbing = true;
    });
    document.addEventListener("pointerdown", () => (tabbing = false));
    document.addEventListener("focusin", (e) => {
      const el = e.target;
      if (!tabbing || !el.closest("main") || el.tagName === "MAIN") return;
      const reveal = () => {
        const rect = el.getBoundingClientRect();
        const limit = header.getBoundingClientRect().bottom + 12;
        if (document.activeElement === el && rect.top < limit) {
          window.scrollBy({ top: rect.top - limit, behavior: "instant" });
        }
      };
      // drugi raz po zakończeniu płynnego przewijania przeglądarki
      setTimeout(reveal, 60);
      setTimeout(reveal, 600);
    });

    // "Przejdź do treści": widoczny dopiero po naciśnięciu Tab
    // Strona z data-no-skip-link (CV, z którego eksportuje się PDF) go nie dostaje.
    const main = document.querySelector("main:not([data-no-skip-link])");
    if (main) {
      if (!main.id) main.id = "content";
      main.setAttribute("tabindex", "-1");
      const skip = document.createElement("a");
      skip.className = "skipLink";
      skip.href = "#" + main.id;
      skip.setAttribute("data-i18n", "common_skip_link");
      skip.textContent =
        localStorage.getItem("selectedLanguage") === "en"
          ? "Skip to content"
          : "Przejdź do treści";
      document.body.prepend(skip);
    }

    // Czytniki ekranu muszą wiedzieć, czy menu jest rozwinięte. Obserwujemy
    // klasę, więc działa też na stronie z własnym toggleMenu.
    const menuButton = document.getElementById("menuToggle");
    if (menuButton && headerLinks) {
      new MutationObserver(() => {
        menuButton.setAttribute(
          "aria-expanded",
          String(headerLinks.classList.contains("show"))
        );
      }).observe(headerLinks, { attributes: true, attributeFilter: ["class"] });
    }

    window.addEventListener("resize", updatePadding, {
      passive: true,
    });
  
    updatePadding();
  
    // Zdarzenie GA4 po kliknięciu CTA w nagłówku (respektuje zgodę cookies)
    document.querySelectorAll(".headerCta").forEach((cta) => {
      cta.addEventListener("click", () => {
        if (typeof gtag === "function") {
          gtag("event", "header_cta_click", { page: location.pathname });
        }
      });
    });
  })();
