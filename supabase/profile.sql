update public.site_profile
set
    name_ru = 'Марк Максимович',
    name_en = 'Mark Maksimovich',
    role = 'Unity Developer',

    bio_ru = 'Я начинающий Unity-разработчик. Создаю самостоятельные игровые проекты под брендом KRYOTIX.',

    bio_en = 'I am an aspiring Unity developer creating independent games under the KRYOTIX brand.',

    location_ru = 'Минск, Беларусь',
    location_en = 'Minsk, Belarus',

    unity_experience = '~2',

    skills = array[
        'Unity', 'C# Basics', '2D / 3D',
        'WebGL', 'Android', 'Windows',
        'UI / HUD', 'Cinemachine', 'VFX',
        'Optimization', 'Game Mechanics',
        'AI-assisted Development'
    ],

    email = 'markmaximovich563@gmail.com',
    telegram = 'https://t.me/Mak_mr26'
where id = 1;