import { t } from '../locales/i18n.js';

export function playIntro() {
    if (sessionStorage.getItem('kryotix-intro')) return;

    if (window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) return;

    sessionStorage.setItem('kryotix-intro', 'true');

    const base = import.meta.env.BASE_URL;
    const intro = document.createElement('div');

    intro.className = 'intro-screen';

    intro.innerHTML = `
        <video playsinline muted
               src="${base}brand/intro.mp4">
        </video>

        <button class="intro-skip">
            ${t('Пропустить')} →
        </button>
    `;

    document.body.appendChild(intro);

    const video = intro.querySelector('video');
    const skip = intro.querySelector('.intro-skip');

    let isClosing = false;

    const timeout = setTimeout(closeIntro, 8000);

    async function closeIntro() {
        if (isClosing) return;

        isClosing = true;
        clearTimeout(timeout);

        video.pause();
        intro.style.pointerEvents = 'none';

        const animation = intro.animate(
            [
                { opacity: 1 },
                { opacity: 0 }
            ],
            {
                duration: 1500,
                easing: 'ease-in-out',
                fill: 'forwards'
            }
        );

        await animation.finished;

        intro.remove();
    }

    skip.addEventListener('click', closeIntro);
    video.addEventListener('ended', closeIntro);
    video.addEventListener('error', closeIntro);

    video.muted = true;
    video.play().catch(closeIntro);
}