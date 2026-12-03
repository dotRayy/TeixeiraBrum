let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
const nav = document.querySelector('nav');
const menuToggle = document.querySelector('.menu-toggle');

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }

  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }

  slides[slideIndex - 1].classList.add("active");

  setTimeout(showSlides, 4000); 
}

if (slides.length > 0) {
  showSlides();
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.classList.toggle('active');
  });
}
