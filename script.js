
/* =========================================================
   NSF PAKISTAN — INTERACTIVE WEBSITE ENGINE
   Modern Vanilla JavaScript (ES6+)

   Main features:
   1. Responsive navigation
   2. Scroll-aware header
   3. Scroll reveal animations
   4. Active navigation tracking
   5. Hero parallax
   6. Interactive book carousel
   7. Accessible syllabus tabs
   8. Contact form submission
   9. Scroll progress indicator
   10. Back-to-top button
   11. Image loading and error handling
   12. Accessibility and reduced-motion support

   File: script.js
========================================================= */

"use strict";


/* =========================================================
   01. GLOBAL CONFIGURATION
========================================================= */

const NSF = {
  selectors: {
    header: ".site-header",
    navigation: ".main-nav",
    menuToggle: ".menu-toggle",
    hero: ".hero",
    heroImage: ".hero-people img",
    bookGrid: ".book-grid",
    syllabusTabs: ".syllabus-tabs",
    contactForm: "#contact-form",
    backToTop: ".back-to-top"
  },

  settings: {
    scrollThreshold: 40,
    revealThreshold: 0.12,
    animationDuration: 700,
    headerOffset: 90
  },

  reducedMotion: window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
};


/* =========================================================
   02. DOM HELPERS
========================================================= */

// Shortcuts for selecting elements.

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];


// Add event listeners only when an element exists.

function listen(element, event, callback, options = {}) {
  if (!element) return;

  element.addEventListener(event, callback, options);
}


// Update classes without repeating classList methods.

function toggleClass(element, className, condition) {
  if (!element) return;

  element.classList.toggle(className, condition);
}


// Check whether an element is currently visible.

function isVisible(element) {
  return !!(
    element &&
    element.getClientRects().length
  );
}


/* =========================================================
   03. RESPONSIVE NAVIGATION
========================================================= */

function initNavigation() {
  const header = $(NSF.selectors.header);
  const nav = $(NSF.selectors.navigation);
  const menuToggle = $(NSF.selectors.menuToggle);

  if (!header || !nav || !menuToggle) return;

  // Open and close the mobile navigation.

  function setMenuState(isOpen) {
    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    nav.classList.toggle("is-open", isOpen);

    document.body.classList.toggle(
      "menu-is-open",
      isOpen
    );
  }

  listen(menuToggle, "click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);
  });


  // Close navigation after clicking a navigation link.

  $$(".main-nav a").forEach(link => {
    listen(link, "click", () => {
      setMenuState(false);
    });
  });


  // Close navigation when clicking outside it.

  listen(document, "click", event => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuState(false);
    }
  });


  // Close navigation with the Escape key.

  listen(document, "keydown", event => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });


  // Prevent the mobile menu remaining open after resizing.

  const desktopQuery = window.matchMedia("(min-width: 901px)");

  listen(desktopQuery, "change", event => {
    if (event.matches) {
      setMenuState(false);
    }
  });
}


/* =========================================================
   04. SCROLL-AWARE HEADER
========================================================= */

// function initHeaderScroll() {
//   const header = $(NSF.selectors.header);

//   if (!header) return;

//   let previousScroll = window.scrollY;
//   let ticking = false;

//   function updateHeader() {
//     const currentScroll = window.scrollY;

//     toggleClass(
//       header,
//       "is-scrolled",
//       currentScroll > NSF.settings.scrollThreshold
//     );

//     // Hide the header while scrolling down.
//     // Reveal it while scrolling up.
//     // Keep it visible near the top of the page.

//     const scrollingDown = currentScroll > previousScroll;

//     if (
//       scrollingDown &&
//       currentScroll > 350
//     ) {
//       header.classList.add("is-hidden");
//     } else {
//       header.classList.remove("is-hidden");
//     }

//     previousScroll = currentScroll;
//     ticking = false;
//   }

//   listen(window, "scroll", () => {
//     if (!ticking) {
//       window.requestAnimationFrame(updateHeader);
//       ticking = true;
//     }
//   }, { passive: true });
// }


/* =========================================================
   05. SCROLL REVEAL ANIMATIONS
========================================================= */

function initScrollReveal() {
  const revealElements = $$(
    [
      ".section-heading",
      ".document-card",
      ".about-inner > div",
      ".front-item",
      ".magazine-cover",
      ".magazine-copy",
      ".book-card",
      ".library-menu",
      ".article-card",
      ".contact-copy",
      ".contact-form"
    ].join(",")
  );

  if (!revealElements.length) return;

  // Avoid hidden content when reduced motion is enabled
  // or Intersection Observer is unavailable.

  if (
    NSF.reducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });

    return;
  }

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    // Slight stagger creates a more editorial appearance.

    element.style.setProperty(
      "--reveal-delay",
      `${(index % 4) * 90}ms`
    );
  });


  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: NSF.settings.revealThreshold,
      rootMargin: "0px 0px -45px 0px"
    }
  );


  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}


/* =========================================================
   06. ACTIVE NAVIGATION TRACKING
========================================================= */

function initActiveNavigation() {
  const navLinks = $$(".main-nav a[href^='#']");

  if (!navLinks.length) return;

  const sections = navLinks
    .map(link => {
      const id = link.getAttribute("href");

      return id && id.length > 1
        ? $(id)
        : null;
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;


  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          const isActive =
            link.getAttribute("href") ===
            `#${entry.target.id}`;

          toggleClass(link, "is-active", isActive);

          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0
    }
  );


  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}


/* =========================================================
   07. SMOOTH ANCHOR NAVIGATION
========================================================= */

function initSmoothNavigation() {
  $$('a[href^="#"]').forEach(link => {
    listen(link, "click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = $(targetId);

      if (!target) return;

      event.preventDefault();

      const header = $(NSF.selectors.header);

      const headerHeight = header
        ? header.offsetHeight
        : 0;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        12;

      window.scrollTo({
        top: targetPosition,
        behavior: NSF.reducedMotion ? "instant" : "smooth"
      });

      // Update URL without forcing another jump.

      if (history.replaceState) {
        history.replaceState(null, "", targetId);
      }
    });
  });
}


/* =========================================================
   08. HERO PARALLAX
========================================================= */

function initHeroParallax() {
  const hero = $(NSF.selectors.hero);
  const heroImage = $(NSF.selectors.heroImage);

  if (!hero || !heroImage || NSF.reducedMotion) return;

  let ticking = false;

  function updateParallax() {
    const bounds = hero.getBoundingClientRect();

    // Stop calculating once the hero leaves the viewport.

    if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
      ticking = false;
      return;
    }

    const progress = Math.max(
      0,
      Math.min(1, -bounds.top / bounds.height)
    );

    const movement = progress * 32;

    heroImage.style.transform =
      `translate3d(0, ${movement}px, 0)`;

    ticking = false;
  }


  listen(window, "scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
}


/* =========================================================
   09. INTERACTIVE BOOK CAROUSEL
========================================================= */

function initBookCarousel() {
  const grid = $(NSF.selectors.bookGrid);

  if (!grid) return;

  const cards = $$(".book-card", grid);

  if (cards.length < 2) return;

  // Convert the existing grid into a horizontally
  // scrollable carousel without changing its HTML.

  grid.classList.add("book-carousel-enhanced");

  grid.setAttribute("tabindex", "0");

  grid.setAttribute(
    "aria-label",
    "Book collection. Use arrow keys to browse."
  );

  grid.setAttribute("role", "region");


  // Create carousel controls dynamically.

  const controls = document.createElement("div");

  controls.className = "book-carousel-controls";

  controls.innerHTML = `
    <button
      class="book-carousel-prev"
      type="button"
      aria-label="Previous books"
    >&#8592;</button>

    <div
      class="book-carousel-status"
      aria-live="polite"
    >1 / ${cards.length}</div>

    <button
      class="book-carousel-next"
      type="button"
      aria-label="Next books"
    >&#8594;</button>
  `;

  grid.insertAdjacentElement("afterend", controls);

  const previousButton = $(".book-carousel-prev", controls);
  const nextButton = $(".book-carousel-next", controls);
  const status = $(".book-carousel-status", controls);

  let activeIndex = 0;


  function getCardStep() {
    const firstCard = cards[0];

    const cardWidth = firstCard.getBoundingClientRect().width;

    const gridStyles = getComputedStyle(grid);

    const gap =
      parseFloat(gridStyles.columnGap) || 20;

    return cardWidth + gap;
  }


  function updateCarousel() {
    const scrollPosition = grid.scrollLeft;

    const step = getCardStep();

    activeIndex = Math.min(
      cards.length - 1,
      Math.max(0, Math.round(scrollPosition / step))
    );

    status.textContent =
      `${activeIndex + 1} / ${cards.length}`;

    previousButton.disabled = scrollPosition <= 2;

    nextButton.disabled =
      grid.scrollLeft + grid.clientWidth >=
      grid.scrollWidth - 2;
  }


  function moveCarousel(direction) {
    const step = getCardStep();

    grid.scrollBy({
      left: step * direction,
      behavior: NSF.reducedMotion ? "instant" : "smooth"
    });
  }


  listen(previousButton, "click", () => {
    moveCarousel(-1);
  });

  listen(nextButton, "click", () => {
    moveCarousel(1);
  });


  // Keyboard navigation.

  listen(grid, "keydown", event => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCarousel(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCarousel(-1);
    }
  });


  listen(grid, "scroll", updateCarousel, {
    passive: true
  });

  listen(window, "resize", updateCarousel);

  updateCarousel();
}


/* =========================================================
   10. SYLLABUS TABS
========================================================= */

function initSyllabusTabs() {
  const tabContainer = $(NSF.selectors.syllabusTabs);

  if (!tabContainer) return;

  const tabs = $$(".tab-button", tabContainer);

  if (!tabs.length) return;

  // Add the content panel because the current HTML
  // contains the tab buttons but no corresponding panel.

  let panel = $("#syllabus-panel");

  if (!panel) {
    panel = document.createElement("div");

    panel.id = "syllabus-panel";

    panel.className = "syllabus-panel";

    panel.setAttribute("role", "tabpanel");

    panel.setAttribute("aria-live", "polite");

    tabContainer.insertAdjacentElement("afterend", panel);
  }


  // These are introductory labels, not a substitute
  // for the organisation's actual reading lists.

  const syllabusContent = {
    marxism: {
      title: "Marxism",
      urdu: "مارکسزم",
      description:
        "An introduction to historical materialism, class relations, political economy and the study of society."
    },

    leninism: {
      title: "Leninism",
      urdu: "لینن ازم",
      description:
        "Explore imperialism, organisation, revolutionary strategy and the role of political movements."
    },

    maoism: {
      title: "Maoism",
      urdu: "ماؤ ازم",
      description:
        "Explore the development of Marxist theory, mass line, contradiction and revolutionary practice."
    }
  };


  function activateTab(tab) {
    const category = tab.dataset.category;

    const content = syllabusContent[category];

    if (!content) return;

    tabs.forEach(item => {
      const isActive = item === tab;

      item.classList.toggle("active", isActive);

      item.setAttribute(
        "aria-selected",
        String(isActive)
      );

      item.setAttribute(
        "tabindex",
        isActive ? "0" : "-1"
      );
    });


    panel.innerHTML = `
      <div class="syllabus-panel-inner">
        <div class="syllabus-panel-copy">
          <h3>${content.title}</h3>
          <p class="urdu" lang="ur" dir="rtl">
            ${content.urdu}
          </p>
          <p>${content.description}</p>
        </div>
      </div>
    `;

    panel.setAttribute(
      "aria-labelledby",
      tab.id || ""
    );

    panel.classList.remove("is-visible");

    requestAnimationFrame(() => {
      panel.classList.add("is-visible");
    });
  }


  // Give each tab an ID for accessibility.

  tabs.forEach((tab, index) => {
    if (!tab.id) {
      tab.id = `syllabus-tab-${index + 1}`;
    }

    tab.setAttribute(
      "aria-controls",
      "syllabus-panel"
    );

    listen(tab, "click", () => {
      activateTab(tab);
    });


    // Keyboard navigation between tabs.

    listen(tab, "keydown", event => {
      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();

      tabs[nextIndex].focus();

      activateTab(tabs[nextIndex]);
    });
  });


  const initialTab =
    tabs.find(tab =>
      tab.getAttribute("aria-selected") === "true"
    ) || tabs[0];

  activateTab(initialTab);
}


/* =========================================================
   11. CONTACT FORM — FORMSUBMIT
========================================================= */



function initContactForm() {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  if (!form) return;

  // Prevent duplicate initialization.
  if (form.dataset.initialized === "true") return;
  form.dataset.initialized = "true";

  // Honeypot field for basic spam protection.
  if (!form.querySelector("#_honey")) {
    const honeypot = document.createElement("input");

    honeypot.type = "text";
    honeypot.name = "_honey";
    honeypot.id = "_honey";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");

    honeypot.style.cssText =
      "position:absolute;left:-9999px;width:1px;height:1px;";

    form.appendChild(honeypot);
  }

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );

  const originalButtonText =
    submitButton?.textContent || "Submit";

  // Display form status.
function updateMessage(message, type) {
  if (!note) return;

  note.classList.remove("success", "error", "loading");
  note.classList.add(type);

  if (type === "success") {
    note.innerHTML = `
      <span class="form-success-message">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9"></circle>
          <path d="m9 12 2 2 4-4"></path>
        </svg>

        <span>${message}</span>
      </span>
    `;
  } else {
    note.textContent = message;
  }
}    if (!note) return;

    note.textContent = message;

    note.classList.remove("success", "error", "loading");
    note.classList.add(type);
  }

  // Submit through Web3Forms AJAX.
  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    // Basic honeypot spam check.
    const honeypot = form.querySelector("#_honey");

    if (honeypot?.value.trim()) {
      console.warn("Contact form: Spam submission blocked.");
      return;
    }

    const formData = new FormData(form);

    // Do not send the local honeypot field.
    formData.delete("_honey");

    // Prevent duplicate submissions.
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    updateMessage(
      "Sending your message. Please wait...",
      "loading"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      console.log("Web3Forms response:", result);

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message || "Your message could not be submitted."
        );
      }

      updateMessage(
        "Thank you! Your message has been received successfully.",
        "success"
      );

      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);

      updateMessage(
        "We couldn't send your message. Please try again or email aenaakmal@gmail.com directly.",
        "error"
      );

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });
}




/* =========================================================
   12. SCROLL PROGRESS INDICATOR
========================================================= */

function initScrollProgress() {
  const progress = document.createElement("div");

  progress.className = "scroll-progress";

  progress.setAttribute("aria-hidden", "true");

  document.body.appendChild(progress);

  let ticking = false;


  function updateProgress() {
    const scrollableHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percentage = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    progress.style.transform =
      `scaleX(${percentage / 100})`;

    ticking = false;
  }


  listen(window, "scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);

      ticking = true;
    }
  }, { passive: true });

  listen(window, "resize", updateProgress);

  updateProgress();
}


/* =========================================================
   13. BACK TO TOP
========================================================= */

function initBackToTop() {
  const button = $(NSF.selectors.backToTop);

  if (!button) return;

  let ticking = false;


  function updateVisibility() {
    toggleClass(
      button,
      "is-visible",
      window.scrollY > 500
    );

    ticking = false;
  }


  listen(window, "scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateVisibility);

      ticking = true;
    }
  }, { passive: true });


  listen(button, "click", event => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: NSF.reducedMotion ? "instant" : "smooth"
    });
  });

  updateVisibility();
}


/* =========================================================
   14. FOOTER COPYRIGHT YEAR
========================================================= */

function initFooterYear() {
  const yearElement = $("#year");

  if (!yearElement) return;

  yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   15. IMAGE LOADING MANAGEMENT
========================================================= */

function initImageHandling() {
  const images = $$("img");

  images.forEach(img => {

    // Prevent broken images from displaying awkwardly.

    listen(img, "error", () => {
      img.classList.add("image-error");

      // Hide only if there is no valid fallback.

      if (!img.dataset.fallbackUsed) {
        img.style.visibility = "hidden";
      }
    }, { once: true });


    // Add a loaded class when images finish loading.

    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("image-loaded");

    } else {
      listen(img, "load", () => {
        img.classList.add("image-loaded");
      }, { once: true });
    }

  });
}


/* =========================================================
   16. CARD INTERACTIONS
========================================================= */

function initCardInteractions() {
  const cards = $$(
    ".document-card, .book-card, .article-card"
  );

  if (NSF.reducedMotion) return;

  cards.forEach(card => {

    listen(card, "pointerenter", () => {
      card.classList.add("is-hovered");
    });

    listen(card, "pointerleave", () => {
      card.classList.remove("is-hovered");
    });

  });
}


/* =========================================================
   17. INITIALISE THE WEBSITE
========================================================= */

function initNSFWebsite() {

  initNavigation();

  // initHeaderScroll();

  initScrollReveal();

  initActiveNavigation();

  initSmoothNavigation();

  initHeroParallax();

  initBookCarousel();

  initSyllabusTabs();

  initContactForm();

  initScrollProgress();

  initBackToTop();

  initFooterYear();

  initImageHandling();

  initCardInteractions();

  console.info(
    "NSF Pakistan website initialised successfully."
  );
}


// Wait until the HTML has been parsed.

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initNSFWebsite,
    { once: true }
  );

} else {

  initNSFWebsite();

}


// books page js


/* ==========================================
   NSF BOOK PAGE INTERACTIONS
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

  // LANGUAGE SWITCHING

  const languageButtons = document.querySelectorAll(
    '.book-language-btn'
  );

  const languagePanels = document.querySelectorAll(
    '.book-language-content'
  );

  languageButtons.forEach(button => {

    button.addEventListener('click', function () {

      const selectedLanguage = this.dataset.language;

      // Update buttons
      languageButtons.forEach(tab => {

        const isActive = tab === this;

        tab.classList.toggle('active', isActive);

        tab.setAttribute(
          'aria-selected',
          isActive ? 'true' : 'false'
        );

      });

      // Switch language panels
      languagePanels.forEach(panel => {

        const isSelected =
          panel.id === selectedLanguage + 'Book';

        panel.hidden = !isSelected;

        panel.classList.toggle('active', isSelected);

      });

    });

  });


  // BOOK CAROUSEL CONTROLS

  const bookCarousel = document.getElementById('bookCarousel');

  const prevButton = document.getElementById('bookScrollPrev');

  const nextButton = document.getElementById('bookScrollNext');

  if (bookCarousel && prevButton && nextButton) {

    prevButton.addEventListener('click', () => {

      bookCarousel.scrollBy({
        left: -200,
        behavior: 'smooth'
      });

    });

    nextButton.addEventListener('click', () => {

      bookCarousel.scrollBy({
        left: 200,
        behavior: 'smooth'
      });

    });

  }

});

// library carousel

