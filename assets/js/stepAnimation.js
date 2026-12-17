document.addEventListener('DOMContentLoaded', function () {
    const intro = document.getElementById('add-step-animation');
    if (!intro || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const text = intro.textContent.trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    let index = 0;
    const duration = Math.max(text.length * 77, 1000) + 'ms';
    text.split(' ').forEach(function (word, wordIndex) {
        if (wordIndex) visual.appendChild(document.createTextNode(' '));
        const wordElement = document.createElement('span');
        wordElement.className = 'word';
        Array.from(word).forEach(function (character) {
            const letter = document.createElement('span');
            letter.className = 'char';
            letter.style.setProperty('--char-index', index++);
            letter.style.setProperty('--bio-duration', duration);
            letter.textContent = character;
            wordElement.appendChild(letter);
        });
        visual.appendChild(wordElement);
    });
    intro.setAttribute('aria-label', text);
    intro.replaceChildren(visual);
});
