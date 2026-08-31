/* ================= MOTO JUMP - INTERACTIVE JAVASCRIPT ================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // ================= SMOOTH SCROLL & NAVBAR ACTIVE ================= 
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ================= SCROLL ANIMATIONS ================= 
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos animables
    document.querySelectorAll('.genre-card, .character-card, .objective-card, .level-card, .player-card, .team-card').forEach(el => {
        observer.observe(el);
    });

    // ================= NAVBAR BACKGROUND CHANGE ON SCROLL ================= 
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 212, 255, 0.1)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // ================= DYNAMIC BUTTON CLICK EFFECTS ================= 
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRipple(e, this);
        });
    });

    function createRipple(event, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');

        // Limpiar ripple anterior si existe
        const oldRipple = button.querySelector('.ripple-effect');
        if (oldRipple) oldRipple.remove();

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    // ================= COUNTER ANIMATION ================= 
    const stats = document.querySelectorAll('.stat strong');
    const hasAnimated = {};

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated[entry.target]) {
                animateCounter(entry.target);
                hasAnimated[entry.target] = true;
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));

    function animateCounter(element) {
        const finalValue = element.textContent.replace(/[^\d]/g, '');
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 50);
        const interval = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                element.textContent = element.dataset.original || element.textContent;
                clearInterval(interval);
            } else {
                element.textContent = currentValue + '+';
            }
        }, 20);
    }

    // ================= CARD HOVER TILT EFFECT ================= 
    const cards = document.querySelectorAll('.genre-card, .character-card, .objective-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });

    // ================= PARALLAX EFFECT ================= 
    const heroSection = document.querySelector('.moto-hero');
    const background = document.querySelector('.moto-background');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        if (background) {
            background.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // ================= PLAY BUTTON FUNCTIONALITY ================= 
    window.startGame = function() {
        const playButton = document.querySelector('[onclick="startGame()"]');
        
        // Efecto visual
        playButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            playButton.style.transform = 'scale(1)';
        }, 150);

        // Aquí irá la lógica del juego
        console.log('🎮 Iniciando Moto Jump...');
        alert('Welcome to Moto Jump! The game is ready to start.');
        
        // Redirigir a la página del juego (cuando esté lista)
        // window.location.href = 'game.html';
    };

    // ================= DIFFICULTY BAR ANIMATION ================= 
    const diffBars = document.querySelectorAll('.diff-bar, .difficulty-fill');
    
    const barObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'width-animate 1.5s ease forwards';
                barObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    diffBars.forEach(bar => barObserver.observe(bar));

    // ================= SCROLL TO TOP BUTTON ================= 
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top-btn';
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ================= DYNAMIC ELEMENT HOVER EFFECTS ================= 
    const features = document.querySelectorAll('.features-list li');
    
    features.forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.animation = `slideInLeft 0.5s ease ${index * 0.1}s forwards`;
    });

    // ================= KEYBOARD NAVIGATION ================= 
    document.addEventListener('keydown', function(e) {
        // Presionar '/' para ir al play
        if (e.key === '/') {
            document.querySelector('#play').scrollIntoView({ behavior: 'smooth' });
        }
        
        // Presionar 'h' para ir al home
        if (e.key === 'h' || e.key === 'H') {
            document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
        }
    });

    // ================= INTERACTIVE TOOLTIPS ================= 
    const tags = document.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(0, 212, 255, 0.3)';
            this.style.transform = 'scale(1.1)';
        });

        tag.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(0, 212, 255, 0.1)';
            this.style.transform = 'scale(1)';
        });
    });

    // ================= LEVEL CARD INTERACTION ================= 
    const levelCards = document.querySelectorAll('.level-card');
    
    levelCards.forEach(card => {
        card.addEventListener('click', function() {
            levelCards.forEach(c => c.style.borderColor = 'rgba(0, 212, 255, 0.2)');
            this.style.borderColor = 'rgba(0, 212, 255, 0.8)';
            this.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.3)';
            
            const levelName = this.querySelector('h4').textContent;
            console.log(`✨ Nivel seleccionado: ${levelName}`);
        });
    });

    // ================= SECTION SCROLL HIGHLIGHT ================= 
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const navLink = document.querySelector(`a[href="#${id}"]`);
            
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => sectionObserver.observe(section));

    // ================= FLOATING ANIMATION ================= 
    const addFloatingStyle = () => {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInLeft {
                from {
                    opacity: 0;
                    transform: translateX(-30px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            .ripple-effect {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }

            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }

            .scroll-to-top-btn {
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
                color: #000;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.3rem;
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.3s ease;
                box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
                z-index: 999;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .scroll-to-top-btn.visible {
                opacity: 1;
                transform: translateY(0);
            }

            .scroll-to-top-btn:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 30px rgba(0, 212, 255, 0.5);
            }

            .animate-in {
                animation: slideInLeft 0.6s ease forwards;
            }
        `;
        document.head.appendChild(style);
    };

    addFloatingStyle();

    // ================= PERFORMANCE LOGGING ================= 
    console.log('%c🎮 Moto Jump - Page Loaded Successfully', 'color: #00d4ff; font-size: 14px; font-weight: bold;');
    console.log('%c✨ Interactive features activated', 'color: #ff6b35; font-size: 12px;');

});

// ================= ADDITIONAL UTILITY FUNCTIONS ================= 

// Función para obtener datos aleatorios
function getRandomValue(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Función para detectar si el elemento está en viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Función para crear partículas flotantes (efecto visual)
function createFloatingParticles(container, count = 10) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(0, 212, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${5 + Math.random() * 5}s infinite`;
        
        if (container) {
            container.appendChild(particle);
        }
    }
}
