import { renderDashboard } from './dashboard.js';
import { supabase } from '../services/supabase.js';

export async function renderAdmin(app) {
    const view = document.createElement('main');
    view.className = 'admin-page';

    app.replaceChildren(view);

    view.innerHTML = '<p>Проверка авторизации...</p>';

    const { data: { user }, error } =
        await supabase.auth.getUser();

    if (!view.isConnected) return;

    if (error || !user) {
        showLogin();
        return;
    }

    const { data: membership, error: accessError } =
        await supabase
            .from('portfolio_admins')
            .select('user_id')
            .eq('user_id', user.id)
            .maybeSingle();

    if (!view.isConnected) return;

    // Проверка прав администратора
    if (accessError || !membership) {
        showPanel(
            'Доступ запрещён',
            'Не удалось подтвердить права администратора.'
        );
        return;
    }

    // Открываем полноценную админку
    await renderDashboard(view, () => renderAdmin(app));

    function showLogin() {
        view.innerHTML = `
            <form class="admin-login">
                <h1 class="brand">KRYOTIX</h1>
                <h2>Admin Panel</h2>

                <label>Email</label>
                <input type="email" name="email"
                       autocomplete="username" required>

                <label>Пароль</label>
                <input type="password" name="password"
                       autocomplete="current-password" required>

                <button class="primary-button" type="submit">
                    Войти
                </button>

                <p class="admin-message" role="status"></p>

                <a href="#/">← Вернуться на сайт</a>
            </form>
        `;

        const form = view.querySelector('form');
        const message = view.querySelector('.admin-message');
        const button = form.querySelector('button');

        form.addEventListener('submit', async event => {
            event.preventDefault();

            button.disabled = true;
            message.textContent = 'Выполняется вход...';

            const { error } =
                await supabase.auth.signInWithPassword({
                    email: form.elements.email.value.trim(),
                    password: form.elements.password.value
                });

            if (error) {
                message.textContent = 'Ошибка входа: ' + error.message;
                button.disabled = false;
                return;
            }

            if (view.isConnected) renderAdmin(app);
        });
    }

    function showPanel(title, description) {
        view.innerHTML = `
            <div class="admin-login">
                <h1 class="brand">KRYOTIX</h1>
                <h2></h2>
                <p class="admin-message"></p>

                <button class="primary-button" id="logout">
                    Выйти
                </button>

                <a href="#/">← Вернуться на сайт</a>
            </div>
        `;

        view.querySelector('h2').textContent = title;

        const message = view.querySelector('.admin-message');
        message.textContent = description;

        view.querySelector('#logout')
            .addEventListener('click', async () => {
                const { error } = await supabase.auth.signOut({
                    scope: 'local'
                });

                if (error) {
                    message.textContent = error.message;
                    return;
                }

                if (view.isConnected) renderAdmin(app);
            });
    }
}