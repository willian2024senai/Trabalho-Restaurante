function toggleMenu() {
    const menu = document.getElementById('menu');
    const carousel = document.getElementById('carousel');
    const button = document.querySelector('.toggle-button');
    menu.classList.toggle('hidden');
    const isMenuHidden = menu.classList.contains('hidden');
    carousel.style.display = isMenuHidden ? 'flex' : 'none';
    button.textContent = isMenuHidden ? 'Mostrar Cardápio' : 'Esconder Cardápio';
}

function toggleItem(itemId) {
    const item = document.getElementById(itemId);
    const showButton = item.nextElementSibling;
    item.classList.toggle('hidden');
    showButton.classList.toggle('hidden');
    const toggleButton = item.querySelector('.item-toggle-button');
    toggleButton.textContent = item.classList.contains('hidden') ? 'Esconder' : 'Esconder';
}

let slideIndex = 0;
const slides = document.querySelector('.carousel-slide');
const totalSlides = document.querySelectorAll('.carousel-item').length;

function moveSlide(direction) {
    slideIndex += direction;
    if (slideIndex >= totalSlides) slideIndex = 0;
    if (slideIndex < 0) slideIndex = totalSlides - 1;
    slides.style.transform = `translateX(-${slideIndex * 100}%)`;
}

// Auto-advance carousel every 5 seconds
setInterval(() => moveSlide(1), 5000);