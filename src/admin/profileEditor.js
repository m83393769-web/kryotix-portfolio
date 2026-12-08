import { supabase } from '../services/supabase.js';
import { escapeHtml as e } from '../services/security.js';

export async function renderProfileEditor(container, onCancel) {
    container.innerHTML = '<p>Загрузка профиля...</p>';

    const { data: p, error } = await supabase
        .from('site_profile')
        .select('*')
        .eq('id', 1)
        .single();

    if (error) {
        container.innerHTML = `
            <p>${e(error.message)}</p>
            <button class="nav-button" id="back">Назад</button>
        `;

        container.querySelector('#back').onclick = onCancel;
        return;
    }

    function field(name, label, type = 'text') {
        return `
            <label>
                ${label}
                <input name="${name}"
                       type="${type}"
                       value="${e(p[name])}">
            </label>
        `;
    }

    function area(name, label) {
        const value = Array.isArray(p[name])
            ? p[name].join('\n')
            : p[name] ?? '';

        return `
            <label>
                ${label}
                <textarea name="${name}"
                          rows="5">${e(value)}</textarea>
            </label>
        `;
    }

    container.innerHTML = `
        <form class="admin-editor">

            <span class="eyebrow">PROFILE EDITOR</span>
            <h2>Редактирование профиля</h2>

            <h3>Основная информация</h3>

            <div class="editor-grid">
                ${field('name_ru', 'Имя RU')}
                ${field('name_en', 'Имя EN')}
                ${field('role', 'Специализация')}
                ${field('unity_experience', 'Опыт работы с Unity')}
                ${field('location_ru', 'Локация RU')}
                ${field('location_en', 'Локация EN')}
            </div>

            <h3>Обо мне</h3>

            <div class="editor-grid">
                ${area('bio_ru', 'Описание RU')}
                ${area('bio_en', 'Описание EN')}
            </div>

            <h3>Технологии и навыки</h3>

            ${area('skills', 'Каждый навык с новой строки')}

            <h3>Контакты</h3>

            ${field('email', 'Email', 'email')}
            ${field('telegram', 'Telegram', 'url')}
            ${field('github', 'GitHub', 'url')}

            <p class="admin-message" role="status"></p>

            <div class="admin-actions">
                <button class="editor-save" type="submit">
                    Сохранить профиль
                </button>

                <button class="nav-button"
                        type="button" id="cancel-profile">
                    Назад
                </button>
            </div>

        </form>
    `;

    const form = container.querySelector('form');
    const message = form.querySelector('.admin-message');
    const submit = form.querySelector('[type="submit"]');

    form.querySelector('#cancel-profile').onclick = onCancel;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        submit.disabled = true;
        message.textContent = 'Сохранение...';

        const values = new FormData(form);

        const payload = Object.fromEntries(values.entries());

        for (const key of Object.keys(payload)) {
            payload[key] = payload[key].trim();
        }

        payload.skills = payload.skills
            .split('\n')
            .map(skill => skill.trim())
            .filter(Boolean);

        try {
            const { error } = await supabase
                .from('site_profile')
                .update(payload)
                .eq('id', 1)
                .select('id')
                .single();

            if (error) throw error;

            message.textContent = '✓ Профиль успешно сохранён';

        } catch (error) {
            message.textContent = 'Ошибка: ' + error.message;
        } finally {
            submit.disabled = false;
        }
    });
}