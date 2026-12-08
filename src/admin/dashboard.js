import { renderResumeEditor } from './resumeEditor.js';
import { renderProfileEditor } from './profileEditor.js';
import { supabase } from '../services/supabase.js';
import { escapeHtml as e } from '../services/security.js';
import { renderProjectEditor } from './projectEditor.js';

export async function renderDashboard(view, onLogout) {
    view.classList.add('admin-dashboard');

    view.innerHTML = `
        <header class="admin-header">
            <h2 class="brand">KRYOTIX / ADMIN</h2>

            <div class="admin-actions">
                <button class="nav-button" id="open-site">
                    Открыть сайт ↗
                </button>

                <button class="nav-button" id="logout">
                    Выйти
                </button>
            </div>
        </header>

        <div class="admin-workspace">

            <div id="project-manager">
                <span class="eyebrow">PROJECT MANAGEMENT</span>

                <div class="admin-toolbar">
                    <h1>Управление проектами</h1>

                    <div class="admin-actions">
                        <button class="nav-button" id="edit-profile">
                            Редактировать профиль
                        </button>

                    <button class="nav-button" id="edit-resume">
                        Управление резюме
                    </button>

                        <button class="editor-save" id="add-project">
                            + Добавить проект
                        </button>
                    </div>
                </div>

                <div class="admin-stats"></div>
                <p class="admin-message" role="status"></p>
                <div class="admin-projects"></div>
            </div>

            <div id="project-editor" hidden></div>

        </div>
    `;

    const manager = view.querySelector('#project-manager');
    const editor = view.querySelector('#project-editor');
    const list = view.querySelector('.admin-projects');
    const stats = view.querySelector('.admin-stats');
    const message = view.querySelector('.admin-message');

    view.querySelector('#open-site').onclick = () => {
        window.location.hash = '#/';
        window.location.reload();
    };

    view.querySelector('#logout').onclick = async () => {
        const { error } = await supabase.auth.signOut({
            scope: 'local'
        });

        if (error) {
            alert(error.message);
            return;
        }

        if (view.isConnected) onLogout();
    };

    function closeEditor() {
        editor.hidden = true;
        editor.innerHTML = '';
        manager.hidden = false;
    }

    function openEditor(project = null) {
        manager.hidden = true;
        editor.hidden = false;

        renderProjectEditor(
            editor,
            project,
            async () => {
                closeEditor();
                await load();
            },
            closeEditor
        );

        window.scrollTo(0, 0);
    }

    view.querySelector('#add-project').onclick =
        () => openEditor();

    view.querySelector('#edit-profile').onclick = () => {
    manager.hidden = true;
    editor.hidden = false;

    renderProfileEditor(editor, closeEditor);

    window.scrollTo(0, 0);
    };

    view.querySelector('#edit-resume').onclick = () => {
    manager.hidden = true;
    editor.hidden = false;

    renderResumeEditor(editor, closeEditor);

    window.scrollTo(0, 0);
    };

    async function load() {
        message.textContent = 'Загрузка проектов...';

        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('sort_order');

        if (error) {
            message.textContent = error.message;
            return;
        }

        message.textContent = '';

        const published = data.filter(p => p.published).length;

        stats.innerHTML = `
            <div class="stat">
                <strong>${data.length}</strong>
                <span>Всего проектов</span>
            </div>

            <div class="stat">
                <strong>${published}</strong>
                <span>Опубликовано</span>
            </div>

            <div class="stat">
                <strong>${data.length - published}</strong>
                <span>Черновики</span>
            </div>
        `;

        list.innerHTML = data.map(project => `
            <article class="admin-project">

                <div class="admin-project-info">
                    <h3>${e(project.title_ru)}</h3>

                    <p>${e(project.genre)} · ${e(project.platform)}</p>

                    <span class="${project.published
                        ? 'status-published'
                        : 'status-draft'}">

                        ${project.published
                            ? '● Опубликован'
                            : '● Черновик'}
                    </span>
                </div>

                <div class="admin-actions">

                    <button class="nav-button"
                            data-edit="${e(project.id)}">
                        Редактировать
                    </button>

                    <button class="nav-button"
                            data-toggle="${e(project.id)}">
                        ${project.published
                            ? 'Скрыть'
                            : 'Опубликовать'}
                    </button>

                    <button class="nav-button danger-button"
                            data-delete="${e(project.id)}">
                        Удалить
                    </button>

                </div>

            </article>
        `).join('');

        list.querySelectorAll('[data-edit]').forEach(button => {
            button.onclick = () => {
                openEditor(data.find(
                    p => p.id === button.dataset.edit
                ));
            };
        });

        list.querySelectorAll('[data-toggle]').forEach(button => {
            button.onclick = async () => {
                const project = data.find(
                    p => p.id === button.dataset.toggle
                );

                button.disabled = true;

                const { error } = await supabase
                    .from('projects')
                    .update({
                        published: !project.published
                    })
                    .eq('id', project.id)
                    .select('id')
                    .single();

                if (error) {
                    message.textContent = error.message;
                    button.disabled = false;
                    return;
                }

                await load();
            };
        });

        list.querySelectorAll('[data-delete]').forEach(button => {
            button.onclick = async () => {
                const project = data.find(
                    p => p.id === button.dataset.delete
                );

                if (!confirm(
                    `Удалить проект "${project.title_ru}"?`
                )) return;

                button.disabled = true;

                const { error } = await supabase
                    .from('projects')
                    .delete()
                    .eq('id', project.id)
                    .select('id')
                    .single();

                if (error) {
                    message.textContent = error.message;
                    button.disabled = false;
                    return;
                }

                await load();
            };
        });
    }

    await load();
}