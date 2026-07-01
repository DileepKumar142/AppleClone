document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Mobile Navigation Menu Toggle
    // ----------------------------------------------------
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navMenuContainer = document.getElementById('nav-menu-container');

    if (menuToggleBtn && navMenuContainer) {
        menuToggleBtn.addEventListener('click', () => {
            const isOpen = menuToggleBtn.classList.toggle('open');
            navMenuContainer.classList.toggle('open');
            
            // Prevent body scroll when menu is open on mobile
            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // ----------------------------------------------------
    // 2. Footer Directory Accordion (Mobile Only)
    // ----------------------------------------------------
    const directoryTitles = document.querySelectorAll('.directory-title');
    
    directoryTitles.forEach(title => {
        title.addEventListener('click', () => {
            // Only trigger in mobile view (width < 768px)
            if (window.innerWidth <= 767) {
                const column = title.closest('.directory-column');
                if (column) {
                    // Toggle current column
                    const isExpanded = column.classList.toggle('expanded');
                    
                    // Optional: Close other columns (accordion behavior)
                    const siblingColumns = column.parentElement.querySelectorAll('.directory-column');
                    siblingColumns.forEach(sibling => {
                        if (sibling !== column) {
                            sibling.classList.remove('expanded');
                        }
                    });
                }
            }
        });
    });

    // Reset footer states if window is resized above mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) {
            const columns = document.querySelectorAll('.directory-column');
            columns.forEach(col => col.classList.remove('expanded'));
            
            // Clean up body overflow if mobile nav was open
            if (menuToggleBtn && menuToggleBtn.classList.contains('open')) {
                menuToggleBtn.classList.remove('open');
                navMenuContainer.classList.remove('open');
                document.body.style.overflow = '';
            }
        }
    });

    // ----------------------------------------------------
    // 3. Apple TV+ Slider / Carousel
    // ----------------------------------------------------
    const track = document.getElementById('carousel-track');
    const slides = document.querySelectorAll('.tv-slide');
    const dotsContainer = document.getElementById('carousel-dots-container');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playIcon = playPauseBtn ? playPauseBtn.querySelector('.play-icon') : null;
    const pauseIcon = playPauseBtn ? playPauseBtn.querySelector('.pause-icon') : null;

    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideInterval = null;
    let isPlaying = true;
    const intervalTime = 4000; // 4 seconds auto-play

    // Initialize carousel dots if not static
    function updateCarousel() {
        if (!track) return;
        
        // Calculate offset percentage based on total slides
        // Since the track is 200% width (for 2 slides) or dynamically sized,
        // shifting by -index * (100 / totalSlides) moves the active slide into view.
        const offset = -currentIndex * (100 / totalSlides);
        track.style.transform = `translateX(${offset}%)`;

        // Update active slide classes for zoom & fade transitions
        slides.forEach((slide, idx) => {
            if (idx === currentIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update dot states
        const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot-btn') : [];
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }

    function startAutoPlay() {
        stopAutoPlay(); // Ensure clean start
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    }

    // Set up dot button event listeners
    if (dotsContainer) {
        dotsContainer.addEventListener('click', (e) => {
            const dot = e.target.closest('.dot-btn');
            if (dot) {
                const targetIdx = parseInt(dot.getAttribute('data-index'), 10);
                if (!isNaN(targetIdx) && targetIdx !== currentIndex) {
                    currentIndex = targetIdx;
                    updateCarousel();
                    if (isPlaying) {
                        startAutoPlay(); // Reset timer on manual action
                    }
                }
            }
        });
    }

    // Set up play/pause control
    if (playPauseBtn && playIcon && pauseIcon) {
        playPauseBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            if (isPlaying) {
                // Resume play
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
                playPauseBtn.setAttribute('aria-label', 'Pause Slideshow');
                startAutoPlay();
            } else {
                // Pause play
                playIcon.classList.remove('hidden');
                pauseIcon.classList.add('hidden');
                playPauseBtn.setAttribute('aria-label', 'Play Slideshow');
                stopAutoPlay();
            }
        });
    }

    // Start auto-slide on load
    if (totalSlides > 1) {
        startAutoPlay();
    }
});
