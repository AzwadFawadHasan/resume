document.addEventListener('DOMContentLoaded', function () {
    const links = [...document.querySelectorAll('#nav-tab-id .nav-link')];
    const content = document.querySelector('.tab-content');
    const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentSection;
    let ticking = false;

    // Match the reading order to the navigation, with all content present in the HTML.
    sections.forEach(section => content.appendChild(section));

    function setActive(target) {
        links.forEach(function (link) {
            const active = link.hash === target;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
        const active = links.find(link => link.hash === target);
        if (innerWidth <= 576 && active) {
            const nav = document.getElementById('nav-tab-id');
            nav.scrollTo({
                left: Math.max(0, active.offsetLeft - (nav.clientWidth - active.clientWidth) / 2),
                behavior: reduceMotion.matches ? 'instant' : 'smooth'
            });
        }
    }

    function emitChange(target) {
        document.dispatchEvent(new CustomEvent('sectionchange', { detail: { sectionId: target } }));
    }

    function syncSection() {
        const offset = innerWidth <= 576 ? 140 : 190;
        let next = '#bio';
        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) next = '#' + section.id;
        });
        if (next !== currentSection) {
            currentSection = next;
            setActive(next);
            history.replaceState(null, '', next);
            emitChange(next);
        }
        ticking = false;
    }

    function requestSync() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(syncSection);
        }
    }

    links.forEach(link => link.addEventListener('click', function (event) {
        const section = document.getElementById(link.hash.slice(1));
        if (!section) return;
        event.preventDefault();
        currentSection = link.hash;
        setActive(currentSection);
        history.pushState(null, '', currentSection);
        emitChange(currentSection);
        section.scrollIntoView({ behavior: reduceMotion.matches ? 'instant' : 'smooth', block: 'start' });
    }));

    // Back/forward navigation should return to the corresponding section too.
    window.addEventListener('popstate', function () {
        const section = document.getElementById(location.hash.slice(1));
        if (section) section.scrollIntoView({ behavior: 'instant', block: 'start' });
        requestSync();
    });
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync);
    const initial = document.getElementById(location.hash.slice(1));
    currentSection = initial ? '#' + initial.id : '#bio';
    setActive(currentSection);
    emitChange(currentSection);
    if (initial) requestAnimationFrame(() => initial.scrollIntoView({ behavior: 'instant', block: 'start' }));
    requestSync();
});
