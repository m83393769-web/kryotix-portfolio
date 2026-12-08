import { uploadImage } from '../services/storageService.js';
import { safeUrl } from '../services/security.js';

export function renderMediaUploader() {
    return `
        <div class="media-upload">
            <h4>Загрузка обложки</h4>

            <img id="cover-preview"
                 class="cover-preview"
                 alt="Обложка проекта" hidden>

            <input type="file"
                   id="cover-file"
                   accept="image/png,image/jpeg,image/webp">

            <button type="button" class="nav-button"
                    id="upload-cover">
                Загрузить обложку
            </button>
        </div>

        <div class="media-upload">
            <h4>Загрузка скриншотов</h4>

            <div id="gallery-preview"
                 class="admin-gallery-preview"></div>

            <input type="file"
                   id="gallery-files"
                   accept="image/png,image/jpeg,image/webp"
                   multiple>

            <button type="button" class="nav-button"
                    id="upload-gallery">
                Загрузить скриншоты
            </button>
        </div>

        <p id="upload-message" role="status"></p>
    `;
}

export function initMediaUploader(form) {
    const coverField = form.elements.image_url;
    const galleryField = form.elements.gallery;

    const coverPreview = form.querySelector('#cover-preview');
    const galleryPreview = form.querySelector('#gallery-preview');
    const message = form.querySelector('#upload-message');

    const coverButton = form.querySelector('#upload-cover');
    const galleryButton = form.querySelector('#upload-gallery');
    const saveButton = form.querySelector('[type="submit"]');
    const cancelButton = form.querySelector('#cancel-editor');

    function refreshPreviews() {
        const cover = safeUrl(coverField.value);

        coverPreview.hidden = !cover;

        if (cover) {
            coverPreview.src = cover;
        } else {
            coverPreview.removeAttribute('src');
        }

        galleryPreview.replaceChildren();

        galleryField.value.split('\n')
            .map(line => safeUrl(line.trim()))
            .filter(Boolean)
            .forEach(url => {
                const image = document.createElement('img');
                image.src = url;
                image.alt = 'Screenshot';
                image.loading = 'lazy';

                galleryPreview.appendChild(image);
            });
    }

    function setBusy(busy) {
        coverButton.disabled = busy;
        galleryButton.disabled = busy;
        saveButton.disabled = busy;
        cancelButton.disabled = busy;
    }

    coverButton.onclick = async () => {
        const input = form.querySelector('#cover-file');
        const file = input.files[0];

        if (!file) {
            message.textContent = 'Выбери изображение.';
            return;
        }

        setBusy(true);
        message.textContent = 'Загрузка обложки...';

        try {
            coverField.value = await uploadImage(
                file,
                form.elements.id.value.trim(),
                'cover'
            );

            refreshPreviews();

            input.value = '';
            message.textContent =
                '✓ Обложка загружена. Сохрани проект.';

        } catch (error) {
            message.textContent = 'Ошибка: ' + error.message;
        } finally {
            setBusy(false);
        }
    };

    galleryButton.onclick = async () => {
        const input = form.querySelector('#gallery-files');
        const files = [...input.files];

        if (!files.length) {
            message.textContent = 'Выбери скриншоты.';
            return;
        }

        setBusy(true);

        try {
            for (let i = 0; i < files.length; i++) {
                message.textContent =
                    `Загрузка ${i + 1} из ${files.length}...`;

                const url = await uploadImage(
                    files[i],
                    form.elements.id.value.trim(),
                    'gallery'
                );

                galleryField.value = [
                    galleryField.value.trim(),
                    url
                ].filter(Boolean).join('\n');

                refreshPreviews();
            }

            message.textContent =
                '✓ Скриншоты загружены. Сохрани проект.';

        } catch (error) {
            message.textContent = 'Ошибка: ' + error.message;
        } finally {
            input.value = '';
            setBusy(false);
        }
    };

    coverField.addEventListener('input', refreshPreviews);
    galleryField.addEventListener('input', refreshPreviews);

    refreshPreviews();
}