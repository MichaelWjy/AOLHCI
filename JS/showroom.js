document.addEventListener('DOMContentLoaded', function () {
    const carousel = document.getElementById('carousel');
    let scrollAmount = 0;
    const slideAmount = 15;
    const slideTimer = 30; // Interval in milliseconds

    // Duplicate the content for infinite scroll
    const carouselContent = carousel.innerHTML;
    carousel.innerHTML += carouselContent;

    let isTransitioning = false;

    function slideCarousel() {
        if (!isTransitioning) {
            isTransitioning = true;
            const maxScrollLeft = carousel.scrollWidth / 2;
            const newScrollLeft = carousel.scrollLeft + slideAmount;

            if (newScrollLeft >= maxScrollLeft) {
                carousel.scrollLeft = 10;
            } else {
                carousel.scrollLeft = newScrollLeft;
            }

            setTimeout(() => {
                isTransitioning = false;
            }, slideTimer);
        }
    }

    setInterval(slideCarousel, slideTimer);

    // Additional event listener to adjust the scroll position if needed
    carousel.addEventListener('scroll', () => {
        const maxScrollLeft = carousel.scrollWidth / 2;
        if (carousel.scrollLeft >= maxScrollLeft) {
            carousel.scrollLeft = 0;
        }
    });
});
