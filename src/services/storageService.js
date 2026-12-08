import { supabase } from './supabase.js';

export async function uploadImage(file, projectId, folder) {
    const formats = {
        'image/png': 'png',
        'image/jpeg': 'jpg',
        'image/webp': 'webp'
    };

    const extension = formats[file.type];

    if (!extension) {
        throw new Error('Допустимые форматы: PNG, JPG, WEBP.');
    }

    if (file.size > 10 * 1024 * 1024) {
        throw new Error('Максимальный размер файла — 10 МБ.');
    }

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(projectId)) {
        throw new Error('Сначала введи корректный ID проекта.');
    }

    const filename = `${crypto.randomUUID()}.${extension}`;

    const path = `projects/${projectId}/${folder}/${filename}`;

    const bucket = supabase.storage.from('portfolio-media');

    const { error } = await bucket.upload(path, file, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: false
    });

    if (error) throw error;

    const { data } = bucket.getPublicUrl(path);

    return data.publicUrl;
}