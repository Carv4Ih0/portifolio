// Animação de scroll para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards de projetos
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    const skillCards = document.querySelectorAll('.skill-card');
    const interestCards = document.querySelectorAll('.interest-card');

    cards.forEach(card => {
        observer.observe(card);
    });

    skillCards.forEach(card => {
        observer.observe(card);
    });

    interestCards.forEach(card => {
        observer.observe(card);
    });
});

// Efeito de hover nos cards com feedback visual
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.4s ease';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transition = 'all 0.4s ease';
    });
});

// Botões de projetos foram removidos - código removido

// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Efeito parallax sutil no hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
});

// Adicionar classe quando header está no topo
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.4)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.2)';
    }
});

// Adicionar estilo para ripple effect
const style = document.createElement('style');
style.textContent = `
    .card-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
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
`;
document.head.appendChild(style);