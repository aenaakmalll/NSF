
/* =========================================
   NSF BLOG SEARCH
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("blog-search");
  const cards = document.querySelectorAll(".other-blog-card");
  const noResults = document.getElementById("blog-no-results");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {

    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach(card => {

      const searchableText = (
        card.innerText + " " + (card.dataset.search || "")
      ).toLowerCase();

      const matches = searchableText.includes(query);

      card.hidden = !matches;

      if (matches) visibleCount++;

    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

  });

});

/* =========================================
   OTHER ARTICLES CAROUSEL
========================================= */

const carousel = document.getElementById("other-blogs-grid");
const prevButton = document.getElementById("blog-prev");
const nextButton = document.getElementById("blog-next");

if (carousel && prevButton && nextButton) {

  const scrollCarousel = (direction) => {

    const card = carousel.querySelector(".other-blog-card");

    if (!card) return;

    const gap = parseFloat(
      getComputedStyle(carousel).gap
    ) || 0;

    carousel.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth"
    });

  };

  prevButton.addEventListener("click", () => {
    scrollCarousel(-1);
  });

  nextButton.addEventListener("click", () => {
    scrollCarousel(1);
  });

}