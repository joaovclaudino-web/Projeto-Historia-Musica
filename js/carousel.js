let index = 0;
const slides = document.querySelectorAll(".slide");

function mostrarSlide() {
  slides.forEach((slide, i) => {
    slide.style.transform = `translateX(${(i - index) * 100}%)`;
  });
}

setInterval(() => {
  index = (index + 1) % slides.length;
  mostrarSlide();
}, 3000);

mostrarSlide();

