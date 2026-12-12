// Shared page components: navbar, contact popup, floating socials and footer.
// Links point at index.html#section so the navbar also works from the other pages.

const CONTACT = {
    github: 'https://github.com/Mohammad-Shamin-Ihsan',
    linkedin: 'https://www.linkedin.com/in/mohammad-ihsan-09b76524b',
    email: 'ihsantain82@gmail.com',
};

const ICONS = {
    github: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>`,
};

const navHTML = `
<header>
    <nav aria-label="Main">
        <a class="brand" href="index.html#hero">Ihsan<span>.</span></a>

        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
            <span></span><span></span><span></span>
        </button>

        <div class="nav-right">
            <ul class="nav-links" id="nav-links">
                <li><a href="index.html#about">About</a></li>
                <li><a href="index.html#projects">Projects</a></li>
                <li><a href="index.html#skills">Skills</a></li>
                <li><a href="index.html#research">Research</a></li>
                <li><a href="index.html#cv">CV</a></li>
                <li><button type="button" class="nav-contact" data-open-contact>Contact Me</button></li>
                <!-- Explore menu hidden for now. To restore, uncomment:
                <li class="dropdown">
                    <a href="javascript:void(0)" class="dropbtn">Explore ▾</a>
                    <div class="dropdown-content">
                        <a href="edu.html">Education</a>
                        <a href="hobby.html">Hobbies</a>
                        <a href="stopwatch.html">Stopwatch</a>
                        <a href="todo.html">To-Do List</a>
                    </div>
                </li>
                -->
            </ul>
            <button id="theme-toggle" type="button" aria-label="Toggle dark mode">🌙</button>
        </div>
    </nav>
</header>
`;

const contactHTML = `
<div class="contact-overlay" id="contact-overlay" hidden>
    <div class="contact-card" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button type="button" class="contact-close" aria-label="Close">&times;</button>
        <h2 id="contact-title">Let's connect</h2>
        <p>I'm open to internships, research collaborations and full-time roles.</p>
        <ul class="contact-links">
            <li>
                <a href="${CONTACT.github}" target="_blank" rel="noopener noreferrer">
                    ${ICONS.github}<span><strong>GitHub</strong><small>Mohammad-Shamin-Ihsan</small></span>
                </a>
            </li>
            <li>
                <a href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer">
                    ${ICONS.linkedin}<span><strong>LinkedIn</strong><small>Mohammad Ihsan</small></span>
                </a>
            </li>
            <li>
                <a href="mailto:${CONTACT.email}">
                    ${ICONS.mail}<span><strong>Email</strong><small>${CONTACT.email}</small></span>
                </a>
            </li>
        </ul>
    </div>
</div>
`;

const socialsHTML = `
<div class="floating-socials">
    <a href="${CONTACT.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>
    <a href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a href="mailto:${CONTACT.email}" aria-label="Email">${ICONS.mail}</a>
</div>
`;

const footerHTML = `
<footer id="page-info">
    <p>&copy; ${new Date().getFullYear()} Mohammad Shamin Ihsan · Built with HTML, CSS &amp; JavaScript</p>
</footer>
`;

function updateThemeButton(theme, btn) {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

function initContactPopup() {
    if (!document.getElementById('contact-overlay')) {
        document.body.insertAdjacentHTML('beforeend', contactHTML);
    }
    const overlay = document.getElementById('contact-overlay');
    const closeBtn = overlay.querySelector('.contact-close');
    let lastFocused = null;

    const open = () => {
        lastFocused = document.activeElement;
        overlay.hidden = false;
        document.body.classList.add('no-scroll');
        closeBtn.focus();
    };
    const close = () => {
        overlay.hidden = true;
        document.body.classList.remove('no-scroll');
        if (lastFocused) lastFocused.focus();
    };

    // Any element with data-open-contact opens the card (navbar, hero button, ...)
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-contact]')) {
            e.preventDefault();
            open();
        }
    });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.hidden) close();
    });
}

export const initNav = () => {
    const navPlaceholder = document.getElementById('nav-bar');
    if (!navPlaceholder) return;
    navPlaceholder.innerHTML = navHTML;

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme, themeBtn);
    themeBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateThemeButton(next, themeBtn);
    });

    // Mobile menu
    const toggle = navPlaceholder.querySelector('.nav-toggle');
    const header = navPlaceholder.querySelector('header');
    const setMenu = (open) => {
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
    navPlaceholder.querySelectorAll('.nav-links a, .nav-links button').forEach((el) =>
        el.addEventListener('click', () => setMenu(false))
    );

    initContactPopup();
};

export const initSocials = () => {
    const el = document.getElementById('socials-placeholder');
    if (el) el.innerHTML = socialsHTML;
};

export const initFooter = () => {
    const el = document.getElementById('footer-root');
    if (el) el.innerHTML = footerHTML;
};
