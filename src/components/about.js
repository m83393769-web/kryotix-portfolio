import { t } from '../locales/i18n.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import { escapeHtml as e } from '../services/security.js';

export function renderAbout() {
    return `
        <section id="about" class="about-section">

            <span class="eyebrow">ABOUT ME</span>
            <h2>${t('Обо мне')}</h2>

            <p>${e(profile.bio)}</p>

            <div class="about-stats">
                <div class="stat">
                    <strong>${e(profile.experience)}</strong>
                    <span>${t('Года работы с Unity')}</span>
                </div>

                <div class="stat">
                    <strong>${String(projects.length).padStart(2, '0')}</strong>
                    <span>${t('Игровых проекта')}</span>
                </div>

                <div class="stat">
                    <strong>${String(new Set(projects.map(p => p.platform)).size).padStart(2, '0')}</strong>
                    <span>${t('Целевые платформы')}</span>
                </div>
            </div>

            <h3>${t('Технологии и навыки')}</h3>

            <div class="skills-grid">
                ${profile.skills.map(skill => `
                    <span>${e(skill)}</span>
                `).join('')}
            </div>

        </section>
    `;
}