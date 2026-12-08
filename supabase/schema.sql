begin;

create table public.projects (
    id text primary key,
    title_ru text not null,
    title_en text not null,
    description_ru text default '',
    description_en text default '',
    details_ru text default '',
    details_en text default '',
    features_ru text[] default '{}',
    features_en text[] default '{}',

    genre text default '',
    platform text default '',
    status text default '',

    image_url text default '',
    video_url text default '',
    gallery text[] default '{}',
    play_url text default '',
    github_url text default '',

    featured boolean default false,
    published boolean not null default false,
    sort_order integer default 0,
    created_at timestamptz default now()
);

create table public.site_profile (
    id integer primary key check (id = 1),
    name_ru text default '',
    name_en text default '',
    role text default 'Unity Developer',
    bio_ru text default '',
    bio_en text default '',
    location_ru text default '',
    location_en text default '',

    skills text[] default '{}',
    unity_experience text default '',

    email text default '',
    telegram text default '',
    github text default '',

    resume_ru text default '',
    resume_en text default ''
);

create table public.portfolio_admins (
    user_id uuid primary key
        references auth.users(id) on delete cascade
);

insert into public.site_profile (id) values (1);

-- Включаем защиту базы

alter table public.projects enable row level security;
alter table public.site_profile enable row level security;
alter table public.portfolio_admins enable row level security;

-- Назначаем права API

revoke all on public.projects,
    public.site_profile,
    public.portfolio_admins
from anon, authenticated;

grant select on public.projects,
    public.site_profile
to anon, authenticated;

grant insert, update, delete
on public.projects to authenticated;

grant update
on public.site_profile to authenticated;

grant select
on public.portfolio_admins to authenticated;

-- Администратор видит только собственную запись

create policy "Read own admin membership"
on public.portfolio_admins
for select to authenticated
using (user_id = (select auth.uid()));

-- Посетители видят только опубликованные проекты

create policy "Read published projects"
on public.projects
for select to anon, authenticated
using (published = true);

-- Администратор управляет всеми проектами

create policy "Admin manage projects"
on public.projects
for all to authenticated
using (
    exists (
        select 1 from public.portfolio_admins
        where user_id = (select auth.uid())
    )
)
with check (
    exists (
        select 1 from public.portfolio_admins
        where user_id = (select auth.uid())
    )
);

-- Публичное чтение профиля

create policy "Read public profile"
on public.site_profile
for select to anon, authenticated
using (true);

-- Редактирование профиля администратором

create policy "Admin update profile"
on public.site_profile
for update to authenticated
using (
    exists (
        select 1 from public.portfolio_admins
        where user_id = (select auth.uid())
    )
)
with check (
    exists (
        select 1 from public.portfolio_admins
        where user_id = (select auth.uid())
    )
);

commit;