insert into public.projects (
    id,
    title_ru,
    title_en,
    description_ru,
    description_en,
    genre,
    platform,
    status,
    featured,
    published,
    sort_order
)
values
(
    'trash-tycoon',
    'Мусорный магнат',
    'Trash Tycoon',
    'Кликер с игровой экономикой, коллекционированием предметов и рекламной монетизацией.',
    'An idle clicker featuring game economy, item collection and ad monetization.',
    'Idle Clicker',
    'WebGL',
    'Подготовка к релизу',
    true, true, 1
),
(
    'obstacle-racing',
    'Obstacle Racing',
    'Obstacle Racing',
    'Гоночная аркада с процедурной генерацией дороги и препятствий.',
    'An arcade racing game with procedurally generated roads and obstacles.',
    '3D Arcade Racing',
    'Windows',
    'Завершён',
    false, true, 2
),
(
    'catch-it',
    'Catch It',
    'Catch It',
    'Мобильная аркада с сенсорным управлением, рекордами и системой скинов.',
    'A mobile arcade game featuring touch controls, high scores and unlockable skins.',
    '2D Arcade',
    'Android',
    'Завершён',
    false, true, 3
),
(
    'nissan-showroom',
    'Nissan GTR Showroom',
    'Nissan GTR Showroom',
    'Интерактивная автомобильная 3D-визуализация.',
    'An interactive 3D automotive visualization.',
    'Interactive 3D',
    'WebGL',
    'Опубликован',
    false, true, 4
)
on conflict (id) do nothing;