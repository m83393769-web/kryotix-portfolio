import { supabase } from '../services/supabase.js';
import { escapeHtml as e, safeUrl } from '../services/security.js';

export async function renderResumeEditor(container, onCancel) {
    container.innerHTML = '<p>Загрузка резюме...</p>';

    const { data: profile, error } = await supabase
        .from('site_profile')
        .select('resume_ru, resume_en')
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

    container.innerHTML = `
        <div class="admin-editor">

            <span class="eyebrow">RESUME MANAGER</span>
            <h2>Управление резюме</h2>

            ${['ru', 'en'].map(lang => `
                <form class="resume-editor" data-resume="${lang}">

                    <h3>${lang === 'ru'
                        ? 'Русская версия'
                        : 'Английская версия'}</h3>

                    <a class="nav-button current-resume"
                       href="${e(safeUrl(profile['resume_' + lang]))}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Открыть текущее резюме ↗
                    </a>

                    <label>
                        Выбрать новый PDF
                        <input type="file"
                               accept=".pdf,application/pdf"
                               required>
                    </label>

                    <button class="editor-save" type="submit">
                        Заменить резюме
                    </button>

                    <p class="admin-message" role="status"></p>

                </form>
            `).join('')}

            <button class="nav-button" id="back">
                ← Назад
            </button>

        </div>
    `;

    container.querySelector('#back').onclick = onCancel;

    container.querySelectorAll('[data-resume]')
        .forEach(form => {

            form.onsubmit = async event => {
                event.preventDefault();

                const lang = form.dataset.resume;
                const file = form.querySelector('input').files[0];
                const message = form.querySelector('.admin-message');
                const button = form.querySelector('button');

                if (!file) return;

                if (!file.name.toLowerCase().endsWith('.pdf')) {
                    message.textContent = 'Разрешены только PDF.';
                    return;
                }

                if (file.size > 10 * 1024 * 1024) {
                    message.textContent = 'Максимальный размер — 10 МБ.';
                    return;
                }

                if (!confirm('Заменить текущее резюме?')) return;

                button.disabled = true;
                message.textContent = 'Загрузка файла...';

                try {
                    const path = `resume/resume-${lang}.pdf`;

                    const bucket = supabase.storage
                        .from('portfolio-media');

                    const { error: uploadError } = await bucket
                        .upload(path, file, {
                            upsert: true,
                            contentType: 'application/pdf',
                            cacheControl: '0'
                        });

                    if (uploadError) throw uploadError;

                    const { data } = bucket.getPublicUrl(path);

                    const url = `${data.publicUrl}?v=${Date.now()}`;

                    const { error: updateError } = await supabase
                        .from('site_profile')
                        .update({
                            [`resume_${lang}`]: url
                        })
                        .eq('id', 1)
                        .select('id')
                        .single();

                    if (updateError) {
                        throw new Error(
                            'Файл заменён, но ссылка не обновилась: '
                            + updateError.message
                        );
                    }

                    form.querySelector('.current-resume').href = url;

                    form.reset();

                    message.textContent =
                        '✓ Резюме успешно обновлено';

                } catch (error) {
                    message.textContent = 'Ошибка: ' + error.message;
                } finally {
                    button.disabled = false;
                }
            };
        });
}