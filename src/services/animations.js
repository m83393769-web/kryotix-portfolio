let observer;

export function initAnimations() {
    observer?.disconnect();

    if (window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) return;

    if (!('IntersectionObserver' in window)) return;

    observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-visible');

            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.1
    });

    const elements = document.querySelectorAll(`
        .hero-content,
        .project-card,
        .project-section,
        .gameplay-preview
    `);

    elements.forEach(element => {
        element.classList.add('reveal-pending');
        observer.observe(element);
    });
}