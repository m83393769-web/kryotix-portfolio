import { profile } from '../data/profile.js';
import { escapeHtml as e } from '../services/security.js';
import { projects } from '../data/projects.js';
import { renderProjectCard } from '../components/projectCard.js';
import { renderAbout } from '../components/about.js';
import { t } from '../locales/i18n.js';

export function renderHome() {
    const base = import.meta.env.BASE_URL;

    return `
        <main>
            <section class="hero">
                <div class="hero-content">
                    <span class="eyebrow">
                        INDEPENDENT GAME DEVELOPER
                    </span>

                    <h1>${e(profile.name)}</h1>
                    <h2>${e(profile.role)}</h2>

                    <p>${t('Разработка игр под брендом KRYOTIX.')}</p>

                    <a class="primary-button" href="#projects">
                        ${t('Мои проекты')} ↓
                    </a>
                </div>

                <img class="hero-logo"
                     src="${base}brand/logo.webp"
                     alt="KRYOTIX">
            </section>

            <section id="projects" class="projects">
                <span class="eyebrow">SELECTED PROJECTS</span>

                <h2>${t('Игровые проекты')}</h2>

                <div class="projects-grid">
                    ${projects.map(renderProjectCard).join('')}
                </div>
            </section>

            ${renderAbout()}
        </main>
    `;
}