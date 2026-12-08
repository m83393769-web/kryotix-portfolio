import { t } from '../locales/i18n.js';
import { escapeHtml as e } from '../services/security.js';

import {
    renderVideo,
    renderGallery,
    renderProjectLinks
} from '../components/projectMedia.js';

export function renderProject(project) {
    return `
        <main class="project-page">

            <span class="eyebrow">${e(project.genre)}</span>

            <h1>${e(t(project.title))}</h1>

            <div class="project-tags">
                <span>Unity</span>
                <span>${e(project.platform)}</span>
                <span>${e(t(project.status))}</span>
            </div>

            ${renderProjectLinks(project)}
            ${renderVideo(project)}

            <section class="project-section">
                <h2>${t('О проекте')}</h2>

                <p>${e(t(project.description))}</p>

                ${project.details ? `
                    <p class="project-details">
                        ${e(project.details)}
                    </p>
                ` : ''}
            </section>

            ${project.features?.length ? `
                <section class="project-section">
                    <h2>${t('Реализованные механики')}</h2>

                    <ul class="feature-list">
                        ${project.features.map(feature => `
                            <li>${e(feature)}</li>
                        `).join('')}
                    </ul>
                </section>
            ` : ''}

            <section class="project-section">
                <h2>${t('Галерея')}</h2>

                ${renderGallery(project)}
            </section>

            <a class="primary-button" href="#projects">
                ← ${t('Все проекты')}
            </a>

        </main>
    `;
}