import { escapeHtml as e } from '../services/security.js';
import { profile } from '../data/profile.js';
import { t } from '../locales/i18n.js';

export function renderFooter() {
    return `
        <footer id="contacts" class="footer">

            <div class="footer-content">
                <div>
                    <a class="brand" href="#/">KRYOTIX</a>
                    <p>Independent Game Development</p>
                    <p>${t(profile.location)}</p>
                </div>

                <div class="footer-links">
                    <h3>${t('Контакты')}</h3>

                    <a href="${profile.telegram}"
                       target="_blank" rel="noopener noreferrer">
                        Telegram ↗
                    </a>

                    <a href="mailto:${profile.email}">
                        Email ↗
                    </a>

                    ${profile.github ? `
                        <a href="${profile.github}"
                           target="_blank" rel="noopener noreferrer">
                            GitHub ↗
                        </a>
                    ` : ''}
                </div>

                <div class="footer-links">
                    <h3>${t('Резюме')}</h3>

                    <a href="${profile.resumeRU}"
                       target="_blank" rel="noopener noreferrer">
                        ${t('Русская версия')} ↗
                    </a>

                    <a href="${profile.resumeEN}"
                       target="_blank" rel="noopener noreferrer">
                        English version ↗
                    </a>
                </div>
            </div>

            <div class="footer-bottom">
                © ${new Date().getFullYear()} KRYOTIX.
                Personal GameDev Portfolio.
            </div>

        </footer>
    `;
}