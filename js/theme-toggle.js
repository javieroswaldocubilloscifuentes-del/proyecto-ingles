(function () {
    const defaultTheme = document.body && document.body.classList.contains('home-page') ? 'light' : 'dark';
    const savedTheme = localStorage.getItem('portfolio-theme') || defaultTheme;
    const isLight = savedTheme === 'light';

    document.documentElement.classList.toggle('light-theme', isLight);
    document.documentElement.classList.toggle('dark-theme', !isLight);

    function createThemeToggle() {
        const navbar = document.querySelector('.navbar .container');
        if (!navbar || document.getElementById('themeToggle')) {
            return;
        }

        const button = document.createElement('button');
        button.id = 'themeToggle';
        button.className = 'theme-toggle';
        button.type = 'button';
        button.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        button.innerHTML = isLight ? '<i class="bi bi-moon-stars-fill"></i>' : '<i class="bi bi-sun-fill"></i>';

        button.addEventListener('click', function () {
            const nextIsLight = !document.documentElement.classList.contains('light-theme');
            document.documentElement.classList.toggle('light-theme', nextIsLight);
            document.documentElement.classList.toggle('dark-theme', !nextIsLight);
            localStorage.setItem('portfolio-theme', nextIsLight ? 'light' : 'dark');
            button.setAttribute('aria-label', nextIsLight ? 'Switch to dark mode' : 'Switch to light mode');
            button.innerHTML = nextIsLight ? '<i class="bi bi-moon-stars-fill"></i>' : '<i class="bi bi-sun-fill"></i>';
        });

        navbar.appendChild(button);
    }

    function createBackToTop() {
        if (document.getElementById('backToTop')) {
            return;
        }

        const button = document.createElement('button');
        button.id = 'backToTop';
        button.className = 'back-to-top';
        button.type = 'button';
        button.setAttribute('aria-label', 'Back to top');
        button.innerHTML = '<span aria-hidden="true">&#8593;</span>';

        button.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        function updateBackToTopVisibility() {
            button.classList.toggle('is-visible', window.scrollY > 0);
        }

        window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
        updateBackToTopVisibility();

        document.body.appendChild(button);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createThemeToggle);
        document.addEventListener('DOMContentLoaded', createBackToTop);
    } else {
        createThemeToggle();
        createBackToTop();
    }
})();
