/**
 * Portfolio site interactivity for Kyeongsup Choi.
 * Handles sidebar toggling, page navigation, carousel, and in-page links.
 */

(function () {
  "use strict";

  // ========== DOM References ==========

  var body = document.body;
  var sidebarToggle = document.getElementById("sidebarToggle");
  var sidebarOverlay = document.getElementById("sidebarOverlay");
  var navLinks = document.querySelectorAll(".nav-link");
  var pages = document.querySelectorAll(".page");
  var carouselTrack = document.getElementById("carouselTrack");
  var slides = document.querySelectorAll(".carousel-slide");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var indicatorContainer = document.getElementById("carouselIndicators");
  var contactForm = document.getElementById("contactForm");

  // ========== Sidebar ==========

  function closeSidebar() {
    body.classList.remove("sidebar-open");
  }

  function toggleSidebar() {
    body.classList.toggle("sidebar-open");
  }

  sidebarToggle.addEventListener("click", toggleSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSidebar();
    }
  });

  // ========== Page Navigation ==========

  function showPage(pageId, updateHash) {
    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    var target = document.getElementById("page-" + pageId);
    if (target) {
      target.classList.add("active");
      if (target.classList.contains("page-content")) {
        target.scrollTop = 0;
      }
    }

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("data-page") === pageId) {
        link.classList.add("active");
      }
    });

    if (updateHash !== false) {
      window.location.hash = pageId === "home" ? "" : pageId;
    }

    closeSidebar();
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      showPage(this.getAttribute("data-page"));
    });
  });

  // In-page links (e.g., "Get in Touch" button on speaking page)
  document.querySelectorAll("[data-page-link]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      showPage(this.getAttribute("data-page-link"));
    });
  });

  // Handle browser back/forward and direct hash URLs
  function handleHash() {
    var hash = window.location.hash.replace("#", "");
    if (hash && document.getElementById("page-" + hash)) {
      showPage(hash, false);
    }
  }

  window.addEventListener("hashchange", handleHash);

  // ========== Carousel ==========

  var currentSlide = 0;
  var totalSlides = slides.length;
  var autoplayInterval = null;
  var autoplayDelay = 5000;

  function buildIndicators() {
    for (var i = 0; i < totalSlides; i++) {
      var dot = document.createElement("button");
      dot.classList.add("carousel-dot");
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      if (i === 0) {
        dot.classList.add("active");
      }
      dot.addEventListener("click", (function (index) {
        return function () {
          goToSlide(index);
          resetAutoplay();
        };
      })(i));
      indicatorContainer.appendChild(dot);
    }
  }

  function updateIndicators() {
    var dots = indicatorContainer.querySelectorAll(".carousel-dot");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    carouselTrack.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    updateIndicators();
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  prevBtn.addEventListener("click", function () {
    prevSlide();
    resetAutoplay();
  });

  nextBtn.addEventListener("click", function () {
    nextSlide();
    resetAutoplay();
  });

  document.addEventListener("keydown", function (e) {
    var homePage = document.getElementById("page-home");
    if (!homePage.classList.contains("active")) return;

    if (e.key === "ArrowLeft") {
      prevSlide();
      resetAutoplay();
    } else if (e.key === "ArrowRight") {
      nextSlide();
      resetAutoplay();
    }
  });

  // Touch/swipe support
  var touchStartX = 0;
  var carousel = document.getElementById("carousel");

  carousel.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener("touchend", function (e) {
    var diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAutoplay();
    }
  }, { passive: true });

  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, autoplayDelay);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  // ========== Contact Form ==========

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent! (Connect a backend to make this functional.)");
    contactForm.reset();
  });

  // ========== Init ==========

  buildIndicators();
  startAutoplay();
  handleHash();
})();
