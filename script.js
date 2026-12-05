document.addEventListener("DOMContentLoaded", () => {
    const animatedSelectors = [
      ".hero h1",
      ".hero-info",
      ".big-photo",
      ".absolute-1",
      ".absolute-2",
      ".absolute-3",
      ".security-text h2",
      ".section-label",
      ".savings-heading h1",
      ".savings-heading p",
      ".savings-grid .savings-card",
      ".investify-badge",
      ".investify-title",
      ".investify-subtitle",
      ".cards-grid .feature-item",
      ".feature-copy h3",
      ".feature-copy p",
      ".saver-copy h2",
      ".saver-copy p",
      ".testimonials-heading",
      ".testimonials-grid .testimonial-card",
      ".featured-logos .featured-logo-img"
    ];
  
    const elements = document.querySelectorAll(animatedSelectors.join(", "));
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
      }
    );
  
    elements.forEach((el) => observer.observe(el));
  });

  document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const closeBtn = document.querySelector(".mobile-close-btn");
    const menu = document.querySelector(".menu");
  
    if (menuBtn && menu) {
      const setMenuState = (open) => {
        menu.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
      };
  
      menuBtn.addEventListener("click", () => {
        setMenuState(!menu.classList.contains("open"));
      });
  
      if (closeBtn) {
        closeBtn.addEventListener("click", () => setMenuState(false));
      }
  
      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
      });
    }
  });