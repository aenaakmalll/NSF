// Mobile navigation, syllabus tab selection and small page enhancements.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after a visitor selects a section.
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Visual active state for the Marxism / Leninism / Maoism tabs.
// Connect these buttons to separate syllabus content when those pages are ready.
document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
  });
});

// Update copyright year automatically.
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Show the back-to-top link after scrolling down.
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
});

// This is only a front-end demo. A backend/form service is needed to deliver messages.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#form-note");
    if (note) {
      note.textContent = "The form layout is working, but it is not connected to an inbox yet. Connect a form service before publishing.";
    }
  });
}
