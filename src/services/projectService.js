import { supabase } from './supabase.js';
import { getLanguage } from '../locales/i18n.js';

function mapProject(row) {
    return {
        id: row.id,

        get title() {
            return getLanguage() === 'en'
                ? row.title_en
                : row.title_ru;
        },

        get description() {
            return getLanguage() === 'en'
                ? row.description_en
                : row.description_ru;
        },

        get details() {
            return getLanguage() === 'en'
                ? row.details_en
                : row.details_ru;
        },

        get features() {
            return (getLanguage() === 'en'
                ? row.features_en
                : row.features_ru) ?? [];
        },

        genre: row.genre,
        platform: row.platform,
        status: row.status,

        image: row.image_url,
        videoUrl: row.video_url,
        gallery: row.gallery ?? [],
        playUrl: row.play_url,
        githubUrl: row.github_url,

        featured: row.featured,
        published: row.published,
        sortOrder: row.sort_order
    };
}

export async function loadProjects() {
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('published', true)
        .order('sort_order', { ascending: true })
        .abortSignal(AbortSignal.timeout(6000));

    if (error) throw error;

    return data.map(mapProject);
}