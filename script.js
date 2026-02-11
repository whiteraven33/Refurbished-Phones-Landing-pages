let slideIndex = 0;
const slides = document.querySelectorAll('.phone-slide');

function autoSlide() {
    slides.forEach(slide => slide.classList.remove('active'));
    
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
}

// Change image every 3 seconds
setInterval(autoSlide, 3000);