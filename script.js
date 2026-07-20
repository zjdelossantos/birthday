// Music Control
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.textContent = '🎵 Play Music';
        isPlaying = false;
    } else {
        bgMusic.play();
        musicBtn.textContent = '⏸️ Pause Music';
        isPlaying = true;
    }
});

// Introduction to Slideshow Transition
const startBtn = document.getElementById('startBtn');
const introSection = document.getElementById('intro');
const slideshowSection = document.getElementById('slideshow');

startBtn.addEventListener('click', () => {
    // Fade out intro
    introSection.style.transition = 'opacity 1s ease';
    introSection.style.opacity = '0';
    
    setTimeout(() => {
        introSection.style.display = 'none';
        slideshowSection.classList.remove('hidden');
        
        // Show first slide
        showSlide(1);
        
        // Auto-play music if not already playing
        if (!isPlaying) {
            bgMusic.play();
            musicBtn.textContent = '⏸️ Pause Music';
            isPlaying = true;
        }
    }, 1000);
});

// Slideshow Functionality
let slideIndex = 1;

function showSlide(n) {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    // Remove active class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    // Show current slide and activate current dot
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

function changeSlide(n) {
    showSlide(slideIndex += n);
}

function currentSlide(n) {
    showSlide(slideIndex = n);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (slideshowSection.classList.contains('hidden')) return;
    
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    }
});

// Auto-advance slideshow (optional - comment out if you want manual only)
let autoSlideInterval;

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Change slide every 5 seconds
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Start auto-slide when slideshow is visible
startBtn.addEventListener('click', () => {
    setTimeout(startAutoSlide, 1500);
});

// Stop auto-slide when user manually navigates
document.querySelector('.prev').addEventListener('click', stopAutoSlide);
document.querySelector('.next').addEventListener('click', stopAutoSlide);

// Add more floating hearts dynamically
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.opacity = '0.7';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = `floatUp ${Math.random() * 3 + 4}s ease-in-out forwards`;
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Add floating heart animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.7;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create hearts periodically
setInterval(createFloatingHeart, 2000);

// Confetti effect on final slide
function createConfetti() {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.zIndex = '9999';
    confetti.style.animation = `confettiFall ${Math.random() * 2 + 3}s linear forwards`;
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti when reaching the last slide
const originalShowSlide = showSlide;
showSlide = function(n) {
    originalShowSlide(n);
    
    if (slideIndex === 5) {
        // Burst of confetti on final slide
        for (let i = 0; i < 50; i++) {
            setTimeout(createConfetti, i * 50);
        }
    }
};