document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DEL MENÚ MÓVIL ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active'); // Muestra/Oculta menú

            // Animación simple del icono (opcional, rota las barras)
            menuToggle.classList.toggle('is-active');
        });
    }

    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('is-active');
        });
    });

    // 1. Smooth scroll para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Lógica GENÉRICA para múltiples carruseles
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach(container => {
        initCarousel(container);
    });

    function initCarousel(carouselContainer) {
        const prevButton = carouselContainer.querySelector('.carousel-button.prev');
        const nextButton = carouselContainer.querySelector('.carousel-button.next');
        // Seleccionamos cualquier tarjeta dentro del track (ya sea .team-member o .value-card)
        // Para eso usamos una clase común que agregamos en el HTML: .carousel-card
        const members = carouselContainer.querySelectorAll('.carousel-card');
        const totalMembers = members.length;

        if (totalMembers === 0) return;

        let currentIndex = 0;
        let autoScrollInterval;
        const AUTO_SCROLL_DELAY = 4000;
        const SCALE_CENTER = 1.1;
        const SCALE_SIDE = 0.85;
        const SPACING = 280;

        function updateCarousel() {
            // Limpieza básica
            members.forEach(member => {
                member.classList.remove('active');
                member.style.zIndex = '1';
                member.style.opacity = '0';
                member.style.pointerEvents = 'none';
                member.style.transform = `translateX(0px) scale(${SCALE_SIDE})`;
            });

            // Índices
            const prevIndex = (currentIndex - 1 + totalMembers) % totalMembers;
            const nextIndex = (currentIndex + 1) % totalMembers;

            // Central (Active)
            const centerMember = members[currentIndex];
            centerMember.classList.add('active');
            centerMember.style.zIndex = '10';
            centerMember.style.opacity = '1';
            centerMember.style.pointerEvents = 'auto';
            centerMember.style.transform = `translateX(0px) scale(${SCALE_CENTER})`;

            // Anterior (Izquierda)
            const prevMember = members[prevIndex];
            prevMember.style.zIndex = '5';
            prevMember.style.opacity = '0.6';
            prevMember.style.transform = `translateX(-${SPACING}px) scale(${SCALE_SIDE})`;

            // Siguiente (Derecha)
            const nextMember = members[nextIndex];
            nextMember.style.zIndex = '5';
            nextMember.style.opacity = '0.6';
            nextMember.style.transform = `translateX(${SPACING}px) scale(${SCALE_SIDE})`;
        }

        function showNextMember() {
            currentIndex = (currentIndex + 1) % totalMembers;
            updateCarousel();
        }

        function showPrevMember() {
            currentIndex = (currentIndex - 1 + totalMembers) % totalMembers;
            updateCarousel();
        }

        // Event Listeners
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                stopAutoScroll();
                showNextMember();
                startAutoScroll();
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                stopAutoScroll();
                showPrevMember();
                startAutoScroll();
            });
        }

        function startAutoScroll() {
            if (totalMembers > 1 && !autoScrollInterval) {
                autoScrollInterval = setInterval(showNextMember, AUTO_SCROLL_DELAY);
            }
        }

        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
        }

        // Pausa al pasar el mouse
        carouselContainer.addEventListener('mouseover', stopAutoScroll);
        carouselContainer.addEventListener('mouseleave', startAutoScroll);

        // Inicializar
        updateCarousel();
        startAutoScroll();
    }

    // --- LÓGICA DEL BOTÓN FLOTANTE DE REDES SOCIALES ---
    const floatingSocialButton = document.getElementById('floatingSocial');
    const mainFab = floatingSocialButton ? floatingSocialButton.querySelector('.main-fab') : null;
    const socialLinksContainer = floatingSocialButton ? floatingSocialButton.querySelector('.social-links-container') : null;

    if (mainFab && socialLinksContainer) {
        mainFab.addEventListener('click', () => {
            floatingSocialButton.classList.toggle('active');
        });

        // Opcional: Cerrar el menú social si se hace clic fuera de él
        document.addEventListener('click', (event) => {
            if (!floatingSocialButton.contains(event.target) && floatingSocialButton.classList.contains('active')) {
                floatingSocialButton.classList.remove('active');
            }
        });
    }
});