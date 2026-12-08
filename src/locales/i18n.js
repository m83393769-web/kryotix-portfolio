let language = localStorage.getItem('kryotix-language') === 'en'
    ? 'en'
    : 'ru';

const translations = {
    'Главная': 'Home',
    'Проекты': 'Projects',
    'Обо мне': 'About me',
    'Контакты': 'Contacts',
    'Резюме': 'Resume',
    'Мои проекты': 'My projects',
    'Игровые проекты': 'Game projects',
    'Марк Максимович': 'Mark Maksimovich',
    'Разработка игр под брендом KRYOTIX.':
        'Game development under the KRYOTIX brand.',

    'Подробнее': 'Explore project',
    'О проекте': 'About the project',
    'Галерея': 'Gallery',
    'Все проекты': 'All projects',
    'Пропустить': 'Skip',

    'Подготовка к релизу': 'Preparing for release',
    'Завершён': 'Completed',
    'Опубликован': 'Published',

    'Года работы с Unity': 'Years with Unity',
    'Игровых проекта': 'Game projects',
    'Целевые платформы': 'Target platforms',
    'Технологии и навыки': 'Technologies & skills',
    'Минск, Беларусь': 'Minsk, Belarus',
    'Русская версия': 'Russian version',

    'Я начинающий Unity-разработчик. Создаю самостоятельные игровые проекты под брендом KRYOTIX.':
        'I am an aspiring Unity developer creating independent games under the KRYOTIX brand.',

    'Мусорный магнат': 'Trash Tycoon',

    'Кликер с игровой экономикой, коллекционированием предметов и рекламной монетизацией.':
        'An idle clicker featuring game economy, item collection and ad monetization.',

    'Гоночная аркада с процедурной генерацией дороги и препятствий.':
        'An arcade racing game with procedurally generated roads and obstacles.',

    'Мобильная аркада с сенсорным управлением, рекордами и системой скинов.':
        'A mobile arcade game featuring touch controls, high scores and unlockable skins.',

    'Интерактивная автомобильная 3D-визуализация.':
        'An interactive 3D automotive visualization.',

    'Играть': 
        'Play',

    'Исходный код': 
        'Source code',

    'Реализованные механики': 
        'Implemented features',
};

export function t(text) {
    return language === 'en'
        ? translations[text] ?? text
        : text;
}

export function getLanguage() {
    return language;
}

export function setLanguage(value) {
    language = value === 'en' ? 'en' : 'ru';

    localStorage.setItem('kryotix-language', language);

    document.documentElement.lang = language;
}

document.documentElement.lang = language;