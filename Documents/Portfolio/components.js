const navHTML = `
<header>
        <nav>
            <div class = "nav-right">
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="index.html#about">About me</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="index.html#skills">Skills</a></li>
                <li><a href="research.html">Research</a></li>
                <li><a href="#contact">Contact Me</a></li>     
                <li class="dropdown">
                    <a href="javascript:void(0)" class="dropbtn">Explore ▾</a>
                    <div class="dropdown-content">
                        <a href="edu.html">Education</a>                      
                        <a href="hobby.html">Hobbies</a>
                        <a href="stopwatch.html">Stopwatch</a>
                        <a href="todo.html">To-Do List</a>
                    </div>
                </li>
            </ul>
            </div>
            <button id="theme-toggle" aria-label="Toggle Theme">🌙 Dark Mode</button>
        </nav>
        
</header>
`;

const socialsHTML = `
<div class="floating-socials">
    <a href="https://github.com/Mohammad-Shamin-Ihsan" target="_blank" aria-label="GitHub">
        <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
    </a>
    <a href="https://www.linkedin.com/in/mohammad-ihsan-09b76524b" target="_blank" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
        </svg>
    </a>
</div>
`;

const footerHTML = `
  <footer id="page-info">
  <hr>
    <p>&copy; 2026 Mohammad Shamin Ihsan. All rights reserved.</p>
    <div id="dynamic-details"></div>
  </footer>
`;

export const initNav = () => {
    const navPlaceholder = document.getElementById('nav-bar');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navHTML;
        
        // Initialize Theme Toggle ONLY after Nav is injected
        const themeToggleBtn = document.getElementById('theme-toggle');
        const htmlElement = document.documentElement;
        
        const savedTheme = localStorage.getItem('theme') || 'light';
        htmlElement.setAttribute('data-theme', savedTheme);
        updateButtonText(savedTheme, themeToggleBtn);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateButtonText(newTheme, themeToggleBtn);
        });
    }
};

function updateButtonText(theme, btnElement) {
    if (theme === 'dark') {
        btnElement.innerHTML = '☀️ Light Mode';
    } else {
        btnElement.innerHTML = '🌙 Dark Mode';
    }
}

export const initSocials = () => {
    const socialsPlaceholder = document.getElementById('socials-placeholder');
    if (socialsPlaceholder) socialsPlaceholder.innerHTML = socialsHTML;
};

export const initFooter = () => {
    const footerRoot = document.getElementById('footer-root');
    if (footerRoot) {
        footerRoot.innerHTML = footerHTML;
        
        const container = document.getElementById('dynamic-details');
        if (container) {
            const pageUrl = window.location.href;
            const lastModified = new Date(document.lastModified).toLocaleDateString();
            container.innerHTML = `
                <p><strong>Page URL:</strong> ${pageUrl}</p>
                <p><strong>Last Updated:</strong> ${lastModified}</p>
            `;
        }
    }
};