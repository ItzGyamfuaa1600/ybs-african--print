document.addEventListener("DOMContentLoaded", () => {
  // 1. Saved Dark/Light Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("shopTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeToggle) themeToggle.textContent = "Light Mode";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("shopTheme", isDark ? "dark" : "light");
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", isExpanded);
    });
  }

  // 3. Fabric Category Filter (Catalog Page)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const fabricCards = document.querySelectorAll(".fabric-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      fabricCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || selectedCategory === cardCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 4. Form Validation (Order Page)
  const orderForm = document.getElementById("order-form");
  const feedback = document.getElementById("form-feedback");

  if (orderForm && feedback) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const fabric = document.getElementById("fabric-choice").value;
      const yards = parseInt(document.getElementById("yards").value, 10);

      if (name.length < 2) {
        feedback.textContent = "Please enter your full name.";
        feedback.className = "feedback error";
        return;
      }

      if (phone.length < 10) {
        feedback.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
        feedback.className = "feedback error";
        return;
      }

      if (!fabric) {
        feedback.textContent = "Please select a fabric type from the dropdown.";
        feedback.className = "feedback error";
        return;
      }

      if (isNaN(yards) || yards < 1) {
        feedback.textContent = "Please enter a valid quantity of at least 1.";
        feedback.className = "feedback error";
        return;
      }

      feedback.textContent = `Thank you, ${name}! Your request for ${yards} yard(s)/piece(s) of ${fabric} has been recorded. We will contact you at ${phone}.`;
      feedback.className = "feedback success";
      orderForm.reset();
    });
  }
});
