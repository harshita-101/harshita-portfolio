// // 1. Dark / Light Mode Toggle with LocalStorage Persistence
// const themeToggleBtn = document.getElementById("theme-toggle");
// const themeIcon = document.getElementById("theme-icon");
// const htmlElement = document.documentElement;

// const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
// htmlElement.setAttribute("data-theme", savedTheme);
// themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

// themeToggleBtn.addEventListener("click", () => {
//   const currentTheme = htmlElement.getAttribute("data-theme");
//   const newTheme = currentTheme === "dark" ? "light" : "dark";
//   htmlElement.setAttribute("data-theme", newTheme);
//   localStorage.setItem("portfolio-theme", newTheme);
//   themeIcon.textContent = newTheme === "dark" ? "☀️" : "🌙";
// });

// // 2. Role-Based Project Filtering (All | Software Dev | Data Analytics)
// const filterButtons = document.querySelectorAll(".filter-btn");
// const projectCards = document.querySelectorAll(".project-card");

// filterButtons.forEach((button) => {
//   button.addEventListener("click", () => {
//     filterButtons.forEach((btn) => btn.classList.remove("active"));
//     button.classList.add("active");

//     const selectedFilter = button.getAttribute("data-filter");

//     projectCards.forEach((card) => {
//       const categories = card.getAttribute("data-category").split(" ");
//       if (selectedFilter === "all" || categories.includes(selectedFilter)) {
//         card.classList.remove("hide");
//       } else {
//         card.classList.add("hide");
//       }
//     });
//   });
// });

// // 3. Mobile Navigation Toggle
// const menuToggleBtn = document.getElementById("menu-toggle");
// const navLinks = document.getElementById("nav-links");

// menuToggleBtn.addEventListener("click", () => {
//   navLinks.classList.toggle("open");
// });

// document.querySelectorAll(".nav-links a").forEach((link) => {
//   link.addEventListener("click", () => {
//     navLinks.classList.remove("open");
//   });
// });

document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Project role filter
  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        projectCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          if (filter === "all" || categories.includes(filter)) {
            card.classList.remove("hide");
          } else {
            card.classList.add("hide");
          }
        });
      });
    });
  }
});