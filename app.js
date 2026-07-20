document.addEventListener('DOMContentLoaded', () => {
    // Animation au scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });

    // Observer les cartes de services
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });

    // Effet de parallaxe
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        document.querySelector('.wood-background').style.backgroundPositionY = 
            `${scrolled * 0.5}px`;
    });

    // Effet 3D sur les cartes
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Animation smooth des boutons de navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('mouseover', (e) => {
            const x = e.pageX - btn.offsetLeft;
            const y = e.pageY - btn.offsetTop;
            btn.style.setProperty('--x', `${x}px`);
            btn.style.setProperty('--y', `${y}px`);
        });
    });

    // Fonction pour gérer les clics sur les boutons de commande
    function handleOrderClick(service) {
        const message = encodeURIComponent(`Je souhaite commander le service de ${service}`);
        const whatsappURL = `https://wa.me/+243818633683?text=${message}`;
        window.open(whatsappURL);
    }

    // Ajouter les écouteurs d'événements aux boutons de commande
    document.querySelectorAll('.order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const service = e.target.closest('.service-card, .card')
                .querySelector('.service-title, .card-title').textContent;
            handleOrderClick(service);
        });
    });

    // Ajout de l'effet de zoom sur les services
    const servicesGrid = document.querySelector('.services-grid');
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            serviceCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.transform = 'scale(0.95)';
                    otherCard.style.opacity = '0.7';
                }
            });
        });

        card.addEventListener('mouseleave', () => {
            serviceCards.forEach(otherCard => {
                otherCard.style.transform = '';
                otherCard.style.opacity = '';
            });
        });
    });
});

// Animation des services au chargement

const floatingBtn = document.querySelector('.floating-btn');
const popupContainer = document.querySelector('.popup-container');
const closeBtn = document.querySelector('.close-btn');
const overlay = document.querySelector('.overlay');

function togglePopup() {
    if (!popupContainer.classList.contains('active')) {
        popupContainer.style.display = 'block';
        setTimeout(() => {
            popupContainer.classList.add('active');
            overlay.classList.add('active');
        }, 10);
    } else {
        popupContainer.classList.remove('active');
        overlay.classList.remove('active');
        setTimeout(() => {
            popupContainer.style.display = 'none';
        }, 300);
    }
}

floatingBtn.addEventListener('click', togglePopup);
closeBtn.addEventListener('click', togglePopup);
overlay.addEventListener('click', togglePopup);

popupContainer.addEventListener('click', function(e) {
    e.stopPropagation();
});
