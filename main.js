// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animation on scroll observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in classes to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in-section');
    observer.observe(section);
});

// Mobile menu toggle (simple implementation)
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');



// Manual Slider Interaction
const sliderWrapper = document.querySelector('.slider-wrapper');
const scrollTrack = document.querySelector('.scroll-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (sliderWrapper && scrollTrack && prevBtn && nextBtn) {
    let currentIndex = 0;
    const items = document.querySelectorAll('.portfolio-item');
    const totalItems = items.length;

    // Update simple function to slide
    const slide = (direction) => {
        // Calculate item width including gap (approximate or dynamic)
        const itemWidth = items[0].offsetWidth;
        const gap = parseInt(window.getComputedStyle(scrollTrack).gap) || 0;
        const moveAmount = itemWidth + gap;

        if (direction === 'next' && currentIndex < totalItems - 1) {
            currentIndex++;
        } else if (direction === 'prev' && currentIndex > 0) {
            currentIndex--;
        }

        scrollTrack.style.transform = `translateX(-${currentIndex * moveAmount}px)`;

        // Button state style (optional opacity)
        prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        nextBtn.style.opacity = currentIndex === totalItems - 1 ? '0.3' : '1';
    };

    // Initial state
    prevBtn.style.opacity = '0.3';

    nextBtn.addEventListener('click', () => slide('next'));
    prevBtn.addEventListener('click', () => slide('prev'));
}

// Video Trigger Logic
document.querySelectorAll('.video-trigger').forEach(trigger => {
    trigger.addEventListener('click', function () {
        const videoSrc = this.getAttribute('data-video-src');
        if (videoSrc) {
            this.innerHTML = `<iframe width="100%" height="100%" src="${videoSrc}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border: none;"></iframe>`;
            this.classList.remove('video-trigger'); // Remove trigger class
        }
    });
});


// Floating Images Logic
const floatingGallery = document.querySelector('.floating-gallery');
if (floatingGallery) {
    const imageUrls = [
        'about_1.jpg',
        'about_2.jpg',
        'about_3.jpg',
        'about_4.jpg',
        'about_5.jpg'
    ];

    function spawnImage() {
        const img = document.createElement('div');
        img.classList.add('floating-image');

        // Random Image
        const url = imageUrls[Math.floor(Math.random() * imageUrls.length)];
        img.style.backgroundImage = `url('${url}')`;

        // Random Size
        const size = Math.random() * 100 + 100; // 100px to 200px
        img.style.width = `${size}px`;
        img.style.height = `${size * 0.75}px`; // 4:3 aspect

        // Random Position
        // Keep away from center (text area) if possible, or just random
        // Simple random for now
        img.style.left = `${Math.random() * 90}%`;
        img.style.top = `${Math.random() * 80 + 10}%`;

        // Random Animation Props
        const duration = Math.random() * 5 + 5; // 5-10s
        img.style.animation = `floatFloat ${duration}s linear forwards`;

        floatingGallery.appendChild(img);

        // Cleanup
        setTimeout(() => {
            img.remove();
        }, duration * 1000);
    }

    // Spawn periodically
    setInterval(spawnImage, 1500); // New image every 1.5s
    spawnImage(); // One immediate
}
