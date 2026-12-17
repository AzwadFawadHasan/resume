document.addEventListener('DOMContentLoaded', function () {
    const cloud = document.getElementById('custom-section');
    if (cloud && 'IntersectionObserver' in window) {
        let visible = false;
        function updateCloud() {
            cloud.classList.toggle('is-offscreen', !visible || document.hidden);
        }
        const observer = new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            updateCloud();
        });
        observer.observe(cloud);
        document.addEventListener('visibilitychange', updateCloud);
    }
    const icons = document.querySelectorAll('lord-icon[data-src]');
    function loadIcon(icon) {
        icon.setAttribute('src', icon.dataset.src);
        icon.removeAttribute('data-src');
    }
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    loadIcon(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '300px' });
        icons.forEach(icon => observer.observe(icon));
    } else icons.forEach(loadIcon);
    function loadAnalytics() {
        ['assets/js/gtag.js', 'assets/js/claritybyms.js'].forEach(function (src) {
            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            document.head.appendChild(script);
        });
        const beacon = document.createElement('script');
        beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        beacon.async = true;
        beacon.dataset.cfBeacon = JSON.stringify({ token: '689aca2823d14417beea90ffd6e2a876' });
        document.head.appendChild(beacon);
    }
    requestAnimationFrame(function () {
        if ('requestIdleCallback' in window) requestIdleCallback(loadAnalytics, { timeout: 2000 });
        else setTimeout(loadAnalytics, 1000);
    });
});
