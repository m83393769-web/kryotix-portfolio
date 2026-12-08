import {
    renderMediaUploader,
    initMediaUploader
} from './mediaUploader.js';
import { supabase } from '../services/supabase.js';
import { escapeHtml as e } from '../services/security.js';

export function renderProjectEditor(
    container,
    project,
    onSave,
    onCancel
) {
    const editing = Boolean(project);
    const p = project ?? {};

    function field(name, label, type = 'text', required = false) {
        return `
            <label>
                ${label}
                <input
                    name="${name}"
                    type="${type}"
                    value="${e(p[name])}"
                    ${required ? 'required' : ''}
                >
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

            <span class="eyebrow">PROJECT EDITOR</span>

            <h2>${editing
                ? 'Редактирование проекта'
                : 'Новый проект'}</h2>

            <h3>Основная информация</h3>

            <label>
                ID проекта (адрес страницы)
                <input name="id"
                       value="${e(p.id)}"
                       placeholder="my-new-game"
                       pattern="[a-z0-9]+(-[a-z0-9]+)*"
                       ${editing ? 'readonly' : ''}
                       required>
            </label>

            <div class="editor-grid">
                ${field('title_ru', 'Название RU', 'text', true)}
                ${field('title_en', 'Название EN', 'text', true)}

                ${field('genre', 'Жанр')}
                ${field('platform', 'Платформа')}
                ${field('status', 'Статус разработки')}
                ${field('sort_order', 'Порядок', 'number')}
            </div>

            <h3>Описание проекта</h3>

            <div class="editor-grid">
                ${area('description_ru', 'Краткое описание RU')}
                ${area('description_en', 'Краткое описание EN')}

                ${area('details_ru', 'Подробное описание RU')}
                ${area('details_en', 'Подробное описание EN')}

                ${area('features_ru', 'Механики RU — по одной на строку')}
                ${area('features_en', 'Механики EN — по одной на строку')}
            </div>

            <h3>Мультимедиа и ссылки</h3>

            ${renderMediaUploader()}

            ${field('image_url', 'URL обложки', 'url')}
            ${field('video_url', 'URL видео', 'url')}
            ${area('gallery', 'Ссылки на скриншоты — по одной на строку')}
            ${field('play_url', 'Ссылка на игру', 'url')}
            ${field('github_url', 'Ссылка на GitHub', 'url')}

            <div class="editor-options">
                <label>
                    <input type="checkbox" name="featured"
                           ${p.featured ? 'checked' : ''}>
                    Главный проект
                </label>

                <label>
                    <input type="checkbox" name="published"
                           ${p.published ? 'checked' : ''}>
                    Опубликован
                </label>
            </div>

            <p class="admin-message" role="status"></p>

            <div class="admin-actions">
                <button class="editor-save" type="submit">
                    Сохранить проект
                </button>

                <button class="nav-button"
                        type="button" id="cancel-editor">
                    Отмена
                </button>
            </div>

        </form>
    `;

    const form = container.querySelector('form');
    initMediaUploader(form);
    const message = form.querySelector('.admin-message');
    const submit = form.querySelector('[type="submit"]');

    form.querySelector('#cancel-editor').onclick = onCancel;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        submit.disabled = true;
        message.textContent = 'Сохранение...';

        const values = new FormData(form);

        const text = name =>
            String(values.get(name) ?? '').trim();

        const lines = name =>
            text(name).split('\n')
                .map(line => line.trim())
                .filter(Boolean);

        const payload = {
            id: editing ? p.id : text('id'),

            title_ru: text('title_ru'),
            title_en: text('title_en'),

            description_ru: text('description_ru'),
            description_en: text('description_en'),

            details_ru: text('details_ru'),
            details_en: text('details_en'),

            features_ru: lines('features_ru'),
            features_en: lines('features_en'),

            genre: text('genre'),
            platform: text('platform'),
            status: text('status'),

            image_url: text('image_url'),
            video_url: text('video_url'),
            gallery: lines('gallery'),

            play_url: text('play_url'),
            github_url: text('github_url'),

            sort_order: Number(text('sort_order') || 0),
            featured: values.has('featured'),
            published: values.has('published')
        };

        try {
            const query = editing
                ? supabase.from('projects')
                    .update(payload).eq('id', p.id)
                : supabase.from('projects')
                    .insert(payload);

            const { error } = await query
                .select('id')
                .single();

            if (error) throw error;

            onSave();

        } catch (error) {
            message.textContent = 'Ошибка: ' + error.message;
            submit.disabled = false;
        }
    });
}