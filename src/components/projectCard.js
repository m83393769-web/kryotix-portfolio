import { t } from '../locales/i18n.js';
import {
    escapeHtml as e,
    safeUrl
} from '../services/security.js';

export function renderProjectCard(project) {
    const image = safeUrl(project.image);

    return `
        <article class="project-card ${project.featured ? 'featured' : ''}">

            <div class="project-cover">
                ${image
                    ? `<img src="${e(image)}"
                            alt="${e(t(project.title))}"
                            loading="lazy">`
                    : `<div class="cover-placeholder">
                           <span>GAME PREVIEW</span>
                           <small>${e(t(project.title))}</small>
                       </div>`
                }

                <span class="project-status">
                    ${e(t(project.status))}
                </span>
            </div>

            <div class="project-content">

                <div class="project-tags">
                    <span>Unity</span>
                    <span>${e(project.genre)}</span>
                    <span>${e(project.platform)}</span>
                </div>

                <h3>${e(t(project.title))}</h3>
                <p>${e(t(project.description))}</p>

                <button class="project-button"
                        data-project="${e(project.id)}">
                    ${t('Подробнее')} ↗
                </button>

            </div>
        </article>
    `;
}