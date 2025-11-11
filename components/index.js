document.addEventListener("DOMContentLoaded", () => {
  
  // For index.html button
  // const mainButton = document.getElementById("main-button");
  // if (mainButton) {
  //   mainButton.addEventListener("click", function () {
  //     window.location.href = "pages/Profile.html";
  //   });
  // }

  // ---- Projects Slideshow ----
  let projectIndex = 0;
  function autoSlides() {
    const slides = document.querySelectorAll(".project-slide");
    if (slides.length === 0) return;

    slides.forEach(slide => slide.style.display = "none");

    projectIndex = (projectIndex % slides.length) + 1;
    slides[projectIndex - 1].style.display = "block";

    setTimeout(autoSlides, 5000);
  }
  autoSlides(); 

  // ---- Participation Slideshow ----
  let partIndex = 1;
  function showParticipation(n) {
    const slides = document.querySelectorAll(".participation-slide");
    if (slides.length === 0) return;

    if (n > slides.length) { partIndex = 1; }
    if (n < 1) { partIndex = slides.length; }

    slides.forEach(slide => slide.style.display = "none");
    slides[partIndex - 1].style.display = "block";
  }

  window.plusSlides = function(n) {
    showParticipation(partIndex += n);
  };

  showParticipation(partIndex); // init first slide
});
