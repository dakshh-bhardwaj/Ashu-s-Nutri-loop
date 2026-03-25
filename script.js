let currentSlide = 0;
window.moveSlide = function(direction) {
    const slides = document.querySelectorAll('.slider-container .slide');
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
};

// Auto-advance the hero slider every 6 seconds
setInterval(() => {
    moveSlide(1);
}, 6000);


document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for Notify Me button
    const notifyBtn = document.getElementById('notifyBtn');
    const notifySection = document.getElementById('notifySection');

    if (notifyBtn && notifySection) {
        notifyBtn.addEventListener('click', () => {
            notifySection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
            // Focus on the email input after scrolling
            setTimeout(() => {
                document.getElementById('emailInput').focus();
            }, 800);
        });
    }

    // Form submission handling
    const form = document.getElementById('earlyAccessForm');
    const successMessage = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            const emailInput = document.getElementById('emailInput');
            const emailValue = emailInput.value.trim();

            if (emailValue) {
                // Here you would typically send the email to a backend or Google Sheet
                // For demonstration, we simulate success:
                
                // Disable input and button
                emailInput.disabled = true;
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.innerText = 'Submitting...';

                // Simulate network request
                setTimeout(() => {
                    form.style.display = 'none';
                    successMessage.classList.remove('hidden');
                    successMessage.classList.add('slide-up');
                }, 800);
            }
        });
    }

    // Intersection Observer for scroll animations (Fade-in elements as they enter viewport)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('hidden');
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Provide the hidden class initially and observe
    const elementsToAnimate = document.querySelectorAll('.fade-in');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

});
