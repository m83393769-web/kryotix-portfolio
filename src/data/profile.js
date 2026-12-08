import { getLanguage } from '../locales/i18n.js';
import { safeUrl } from '../services/security.js';

const base = import.meta.env.BASE_URL;

let data = {
    name_ru: 'Марк Максимович',
    name_en: 'Mark Maksimovich',
    role: 'Unity Developer',
    bio_ru: 'Разрабатываю игры под брендом KRYOTIX.',
    bio_en: 'Developing games under the KRYOTIX brand.',
    location_ru: 'Минск, Беларусь',
    location_en: 'Minsk, Belarus',
    unity_experience: '~2',
    skills: ['Unity', 'C# Basics', '2D / 3D'],
    email: 'markmaximovich563@gmail.com',
    telegram: 'https://t.me/Mak_mr26',
    github: '',
    resume_ru: '',
    resume_en: ''
};

export function setProfile(newData) {
    data = newData;
}

export const profile = {
    get name() {
        return data[`name_${getLanguage()}`];
    },

    get bio() {
        return data[`bio_${getLanguage()}`];
    },

    get location() {
        return data[`location_${getLanguage()}`];
    },

    get role() {
        return data.role;
    },

    get experience() {
        return data.unity_experience;
    },

    get skills() {
        return data.skills ?? [];
    },

    get email() {
        return data.email;
    },

    get telegram() {
        return safeUrl(data.telegram);
    },

    get github() {
        return safeUrl(data.github);
    },

    get resumeRU() {
        return safeUrl(data.resume_ru)
            || `${base}resume/resume-ru.pdf`;
    },

    get resumeEN() {
        return safeUrl(data.resume_en)
            || `${base}resume/resume-en.pdf`;
    }
};