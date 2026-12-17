document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('back-to-top');
    if (!button) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateVisibility() {
        button.hidden = window.scrollY < 300;
    }
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
    button.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        // Move keyboard focus away from the button before it disappears.
        const heading = document.querySelector('h1');
        if (heading) {
            const previousTabindex = heading.getAttribute('tabindex');
            heading.setAttribute('tabindex', '-1');
            heading.focus({ preventScroll: true });
            heading.addEventListener('blur', function () {
                if (previousTabindex === null) heading.removeAttribute('tabindex');
                else heading.setAttribute('tabindex', previousTabindex);
            }, { once: true });
        }
    });
});
