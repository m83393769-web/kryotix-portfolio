import './styles/admin.css';
import { renderAdmin } from './admin/admin.js';
import { setProfile } from './data/profile.js';
import { loadProfile } from './services/profileService.js';
import './styles/global.css';
import './styles/projects.css';
import './styles/project-page.css';
import './styles/effects.css';
import './styles/layout.css';
import './styles/media.css';

import { renderHome } from './pages/home.js';
import { renderProject } from './pages/project.js';
import { projects, setProjects } from './data/projects.js';
import { loadProjects } from './services/projectService.js';

import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { playIntro } from './components/intro.js';
import { initAnimations } from './services/animations.js';
import { initGallery } from './components/projectMedia.js';
import { setLanguage, t } from './locales/i18n.js';


const app = document.querySelector('#app');

function renderPage(content) {
    app.innerHTML = `
        ${renderHeader()}
        ${content}
        ${renderFooter()}
    `;

    initAnimations();
    initGallery();
}

function router() {
    const hash = window.location.hash;

    if (hash === '#/admin') {
    document.title = 'KRYOTIX | Admin';
    renderAdmin(app);
    window.scrollTo(0, 0);
    return;
    }

    if (hash.startsWith('#/project/')) {
        const id = hash.replace('#/project/', '');
        const project = projects.find(p => p.id === id);

        if (project) {
            renderPage(renderProject(project));
            document.title = `${t(project.title)} | KRYOTIX`;

            window.scrollTo({
                top: 0,
                behavior: 'instant'
            });

            return;
        }
    }

    renderPage(renderHome());

    document.title = 'KRYOTIX | Portfolio';

    const sections = [
        '#projects',
        '#about',
        '#contacts'
    ];

    if (sections.includes(hash)) {
        document.querySelector(hash)?.scrollIntoView({
            behavior: 'smooth'
        });
    } else {
        window.scrollTo({
            top: 0,
            behavior: 'instant'
        });
    }
}

app.addEventListener('click', event => {
    const langButton = event.target.closest('[data-lang]');

    if (langButton) {
        setLanguage(langButton.dataset.lang);
        router();
        return;
    }

    const button = event.target.closest('[data-project]');

    if (button) {
        window.location.hash =
            `/project/${button.dataset.project}`;
    }
});

window.addEventListener('hashchange', router);

async function initApp() {
    const [projectsResult, profileResult] =
        await Promise.allSettled([
            loadProjects(),
            loadProfile()
        ]);

    if (projectsResult.status === 'fulfilled') {
        setProjects(projectsResult.value);

        console.log(
            'Projects loaded from Supabase:',
            projectsResult.value.length
        );
    } else {
        console.warn(
            'Using local projects:',
            projectsResult.reason
        );
    }

    if (profileResult.status === 'fulfilled') {
        setProfile(profileResult.value);
        console.log('Profile loaded from Supabase');
    } else {
        console.warn(
            'Using local profile:',
            profileResult.reason
        );
    }

    router();

    if (
        !window.location.hash.startsWith('#/project/') &&
        window.location.hash !== '#/admin'
    ) {
        playIntro();
    }
}

initApp();