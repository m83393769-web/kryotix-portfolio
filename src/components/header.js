import { escapeHtml as e } from '../services/security.js';
import { profile } from '../data/profile.js';
import { t, getLanguage } from '../locales/i18n.js';

export function renderHeader() {
    const lang = getLanguage();

    return `
        <header class="header">
            <a class="brand" href="#/">KRYOTIX</a>

            <nav class="navigation">
                <a href="#/">${t('Главная')}</a>
                <a href="#projects">${t('Проекты')}</a>
                <a href="#about">${t('Обо мне')}</a>
                <a href="#contacts">${t('Контакты')}</a>
            </nav>

            <div class="header-actions">

                ${profile.github ? `
                    <a class="nav-button"
                       href="${profile.github}"
                       target="_blank"
                       rel="noopener noreferrer">
                        GitHub ↗
                    </a>
                ` : ''}

                <a class="nav-button resume-button"
                    href="${e(lang === 'ru'
                        ? profile.resumeRU
                        : profile.resumeEN)}"
                   target="_blank"
                   rel="noopener noreferrer">
                    ${t('Резюме')} ↗
                </a>

                <div class="language-switch">
                    <button data-lang="ru"
                        class="${lang === 'ru' ? 'active' : ''}"
                        aria-pressed="${lang === 'ru'}">
                        RU
                    </button>

                    <button data-lang="en"
                        class="${lang === 'en' ? 'active' : ''}"
                        aria-pressed="${lang === 'en'}">
                        EN
                    </button>
                </div>

            </div>
        </header>
    `;
}