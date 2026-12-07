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
