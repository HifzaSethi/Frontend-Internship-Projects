// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

//LANDING PAGE

document.addEventListener("DOMContentLoaded", () => {
  //  Navbar
  window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 50);
  });

  // Mobile Menu Toggle
  const menuBtn = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuBtn.classList.toggle("active");
    });
  }

  // 3. Testimonials Slider
  let currentSlide = 0;
  const slides = document.querySelectorAll(".testimonial-slide");
  const nextBtn = document.querySelector(".testimonial-controls .next");
  const prevBtn = document.querySelector(".testimonial-controls .prev");

  // Function to show slide
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.hidden = i !== index; // show only current slide
    });
  }

  // Next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  // Previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  // Event listeners for slider buttons
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);

  // Auto-slide
  setInterval(nextSlide, 5000);

  // Show first slide on load
  showSlide(currentSlide);

  // ====== 4. Contact Form Validation ======
  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const message = document.querySelector("#message").value.trim();

      let valid = true;

      // Clear previous errors
      document.getElementById("nameError").textContent = "";
      document.getElementById("emailError").textContent = "";
      document.getElementById("messageError").textContent = "";
      document.getElementById("formFeedback").textContent = "";

      // Validation
      if (name === "") {
        document.getElementById("nameError").textContent = "Name is required.";
        valid = false;
      }
      if (email === "") {
        document.getElementById("emailError").textContent =
          "Email is required.";
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").textContent =
          "Invalid email format.";
        valid = false;
      }
      if (message === "") {
        document.getElementById("messageError").textContent =
          "Message cannot be empty.";
        valid = false;
      }

      if (valid) {
        document.getElementById("formFeedback").textContent =
          "Thank you! Your message has been sent.";
        contactForm.reset();
      }
    });
  }
});
