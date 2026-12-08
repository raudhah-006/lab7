document.addEventListener("DOMContentLoaded", function () {

  // =========================================
  // 1. AUTOMATIC SLIDESHOW (Section 7.4)
  // =========================================
  let slideIndex = 0;

  function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3500); // Transition every 3.5 seconds
  }

  showSlides();

  // =========================================
  // 2. PROGRESS BAR CONTROLS (Section 7.6)
  // =========================================
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");
  const increaseButton = document.getElementById("increase-progress");
  const resetButton = document.getElementById("reset-progress");
  let progress = 40; // Initial progress value

  increaseButton.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      progressBar.style.width = progress + "%";
      progressText.textContent = progress + "%";
    } else {
      alert("Project milestone is already 100% complete!");
    }
  });

  resetButton.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressText.textContent = "0%";
  });

  // =========================================
  // 3. COLLAPSIBLE SECTIONS (Section 7.7)
  // =========================================
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
      this.classList.toggle("active");
      const content = this.nextElementSibling;
      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  });

  // =========================================
  // 4. FORM SUBMISSION FEEDBACK (Section 7.2)
  // =========================================
  const portalForm = document.getElementById("portal-form");
  portalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    alert("Welcome back, " + email + "! Login successful.");
    portalForm.reset();
  });

});