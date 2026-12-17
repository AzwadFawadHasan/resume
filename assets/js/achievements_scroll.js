document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.querySelector('#achievements_section .horizontal-scroll-wrapper');
    const track = wrapper && wrapper.querySelector('.horizontal');
    if (!track || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);
    // Let the navigation finish arranging the continuous page before measuring it.
    requestAnimationFrame(function () {
        const media = gsap.matchMedia();
        media.add('(min-width: 769px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)', function () {
            const distance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);
            wrapper.classList.add('is-scroll-animated');
            wrapper.scrollLeft = 0;
            gsap.to(track, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                    id: 'achievements-scroll',
                    trigger: wrapper,
                    start: 'center center',
                    end: () => '+=' + distance(),
                    pin: wrapper,
                    scrub: true,
                    invalidateOnRefresh: true
                }
            });
            return () => wrapper.classList.remove('is-scroll-animated');
        });
        let refreshPending = false;
        function refreshLayout() {
            if (ScrollTrigger.isScrolling()) {
                refreshPending = true;
                return;
            }
            refreshPending = false;
            ScrollTrigger.refresh();
        }
        ScrollTrigger.addEventListener('scrollEnd', function () {
            if (refreshPending) refreshLayout();
        });
        if (document.fonts) document.fonts.ready.then(refreshLayout);
        // Images and cards above this section can change its scroll position after startup.
        let refreshTimer;
        const layoutObserver = new ResizeObserver(function () {
            clearTimeout(refreshTimer);
            refreshTimer = setTimeout(refreshLayout, 150);
        });
        document.querySelectorAll('.tab-content > .tab-pane').forEach(function (section) {
            if (section.id !== 'achievements') layoutObserver.observe(section);
        });
        window.addEventListener('load', refreshLayout, { once: true });
        ScrollTrigger.refresh();
    });
});
