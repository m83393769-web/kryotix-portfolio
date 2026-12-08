import { t } from '../locales/i18n.js';

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function safeUrl(value) {
    if (!value) return '';

    try {
        const url = new URL(value, document.baseURI);

        return ['http:', 'https:'].includes(url.protocol)
            ? url.href
            : '';
    } catch {
        return '';
    }
}

/* YouTube */

function getYouTubeId(value) {
    try {
        const url = new URL(value);
        let id = '';

        if (url.hostname === 'youtu.be') {
            id = url.pathname.split('/')[1];
        } else if ([
            'youtube.com',
            'www.youtube.com',
            'm.youtube.com',
            'www.youtube-nocookie.com'
        ].includes(url.hostname)) {
            id = url.searchParams.get('v')
                || url.pathname.split('/')[2];
        }

        return /^[\w-]{11}$/.test(id) ? id : null;
    } catch {
        return null;
    }
}

/* Video player */

export function renderVideo(project) {
    const url = safeUrl(project.videoUrl);
    const youtubeId = getYouTubeId(url);

    if (youtubeId) {
        return `
            <div class="gameplay-player">
                <iframe
                    src="https://www.youtube-nocookie.com/embed/${youtubeId}"
                    title="Gameplay video"
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </div>
        `;
    }

    if (url && /\.(mp4|webm)$/i.test(new URL(url).pathname)) {
        return `
            <div class="gameplay-player">
                <video controls playsinline preload="metadata"
                       src="${escapeHtml(url)}">
                </video>
            </div>
        `;
    }

    return `
        <div class="gameplay-preview">
            <span>▶</span>
            <p>GAMEPLAY VIDEO</p>
        </div>
    `;
}

/* Screenshot gallery */

export function renderGallery(project) {
    const images = (project.gallery ?? [])
        .map(safeUrl)
        .filter(Boolean);

    if (!images.length) {
        return `
            <div class="gallery-grid">
                ${[1, 2, 3, 4].map(number => `
                    <div class="gallery-placeholder">
                        SCREENSHOT 0${number}
                    </div>
                `).join('')}
            </div>
        `;
    }

    return `
        <div class="gallery-grid">
            ${images.map((image, index) => `
                <button class="gallery-item"
                        data-gallery-index="${index}">
                    <img src="${escapeHtml(image)}"
                         alt="Screenshot ${index + 1}"
                         loading="lazy">
                </button>
            `).join('')}
        </div>

        <dialog class="lightbox" id="lightbox">
            <button class="lightbox-close"
                    data-close aria-label="Close">✕</button>

            <button class="lightbox-prev"
                    data-prev aria-label="Previous">❮</button>

            <img class="lightbox-image" alt="Screenshot">

            <button class="lightbox-next"
                    data-next aria-label="Next">❯</button>

            <div class="lightbox-counter"></div>
        </dialog>
    `;
}

/* Gallery controls */

export function initGallery() {
    const dialog = document.querySelector('#lightbox');

    if (!dialog) return;

    const items = [...document.querySelectorAll('.gallery-item')];
    const image = dialog.querySelector('.lightbox-image');
    const counter = dialog.querySelector('.lightbox-counter');

    let index = 0;

    function show(number) {
        index = (number + items.length) % items.length;

        image.src = items[index].querySelector('img').src;
        counter.textContent = `${index + 1} / ${items.length}`;
    }

    items.forEach((item, number) => {
        item.addEventListener('click', () => {
            show(number);
            dialog.showModal();
        });
    });

    dialog.querySelector('[data-close]')
        .addEventListener('click', () => dialog.close());

    dialog.querySelector('[data-prev]')
        .addEventListener('click', () => show(index - 1));

    dialog.querySelector('[data-next]')
        .addEventListener('click', () => show(index + 1));

    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
            show(index - 1);
        }

        if (event.key === 'ArrowRight') {
            show(index + 1);
        }
    });
}

/* External project links */

export function renderProjectLinks(project) {
    const links = [
        [project.playUrl, 'Играть'],
        [project.githubUrl, 'Исходный код']
    ];

    return `
        <div class="project-links">
            ${links.map(([value, label]) => {
                const url = safeUrl(value);

                return url ? `
                    <a class="nav-button"
                       href="${escapeHtml(url)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        ${t(label)} ↗
                    </a>
                ` : '';
            }).join('')}
        </div>
    `;
}