let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
const nav = document.querySelector('nav');
const menuToggle = document.querySelector('.menu-toggle');

/**
 * Controla a transição automática dos slides.
 */
function showSlides() {
  // Remove a classe 'active' de todos os slides para esconder
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }

  // Avança o índice, ou volta ao primeiro se necessário
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }

  // Adiciona a classe 'active' ao slide atual para mostrar
  slides[slideIndex - 1].classList.add("active");

  // Define um timer para chamar a função novamente após 4 segundos
  setTimeout(showSlides, 4000); 
}

// Inicia o slideshow APENAS se houver slides na página atual
if (slides.length > 0) {
  showSlides();
}

/**
 * Alterna o menu mobile (Abre/Fecha e Anima o Ícone)
 */
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.classList.toggle('active');
  });
}