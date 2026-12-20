// =========================================================
// NAYRA PROPERTIES - HOME PAGE HERO SLIDESHOW
// Slide 1 is the photo written in index.html.
// The other slides are the cover photo (first photo) of
// every property in js/properties.js, added automatically.
// =========================================================

const heroVisual = document.querySelector('.hero-visual');

// ---------- Add one slide per property ----------
if (heroVisual && typeof PROPERTIES !== 'undefined') {
    PROPERTIES.forEach(function (property) {
        const slide = document.createElement('img');
        slide.className = 'hero-slide';
        slide.src = property.photos[0].src;
        slide.alt = property.photos[0].alt;
        slide.setAttribute('aria-hidden', 'true');
        heroVisual.appendChild(slide);
    });
}

const heroSlides = document.querySelectorAll('.hero-slide');

// Only run if there is more than one slide
if (heroVisual && heroSlides.length > 1) {

    const SECONDS_PER_SLIDE = 5;
    const total = heroSlides.length;

    // People who asked their device for less motion start paused
    const prefersLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentSlide = 0;
    let timer = null;
    let pausedByUser = prefersLessMotion;
    let pausedByHover = false;

    // ---------- Build the dots and the pause button ----------
    const controls = document.createElement('div');
    controls.className = 'hero-controls';

    const dots = [];

    heroSlides.forEach(function (slide, index) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-dot';
        dot.setAttribute('aria-label', 'Show photo ' + (index + 1) + ' of ' + total);

        dot.addEventListener('click', function () {
            showSlide(index);
            restartTimer();
        });

        controls.appendChild(dot);
        dots.push(dot);
    });

    const pauseButton = document.createElement('button');
    pauseButton.type = 'button';
    pauseButton.className = 'hero-pause';
    controls.appendChild(pauseButton);

    heroVisual.appendChild(controls);

    // ---------- Show one slide ----------
    function showSlide(index) {
        currentSlide = (index + total) % total;   // wraps back to the first

        heroSlides.forEach(function (slide, i) {
            const isActive = i === currentSlide;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });

        dots.forEach(function (dot, i) {
            if (i === currentSlide) {
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.removeAttribute('aria-current');
            }
        });
    }

    // ---------- The automatic timer ----------
    function stopTimer() {
        clearInterval(timer);
        timer = null;
    }

    function startTimer() {
        stopTimer();

        if (!pausedByUser && !pausedByHover) {
            timer = setInterval(function () {
                showSlide(currentSlide + 1);
            }, SECONDS_PER_SLIDE * 1000);
        }
    }

    function restartTimer() {
        startTimer();
    }

    // ---------- Pause / Play button ----------
    function updatePauseButton() {
        pauseButton.textContent = pausedByUser ? 'Play' : 'Pause';
        pauseButton.setAttribute('aria-label', pausedByUser ? 'Play the slideshow' : 'Pause the slideshow');
    }

    pauseButton.addEventListener('click', function () {
        pausedByUser = !pausedByUser;
        updatePauseButton();
        startTimer();
    });

    // ---------- Pause while the mouse or keyboard is on the photo ----------
    heroVisual.addEventListener('mouseenter', function () {
        pausedByHover = true;
        startTimer();
    });

    heroVisual.addEventListener('mouseleave', function () {
        pausedByHover = false;
        startTimer();
    });

    heroVisual.addEventListener('focusin', function () {
        pausedByHover = true;
        startTimer();
    });

    heroVisual.addEventListener('focusout', function () {
        pausedByHover = false;
        startTimer();
    });

    // ---------- Start ----------
    showSlide(0);
    updatePauseButton();
    startTimer();
}