// ========================================
// MENÚ MÓVIL
// ========================================
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
    
    // Animar hamburguesa
    const menuToggle = document.querySelector('.menu-toggle');
    menuToggle.classList.toggle('active');
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active');
    
    const menuToggle = document.querySelector('.menu-toggle');
    menuToggle.classList.remove('active');
}

// ========================================
// GENERADOR DE PARTÍCULAS
// ========================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(0, 102, 255, 0.8), transparent);
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            animation: float ${duration}s ease-in-out ${delay}s infinite;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// CONTADOR ANIMADO
// ========================================
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current + (element.dataset.suffix || '');
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function initCounters() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const text = entry.target.textContent;
                
                // Detectar el tipo de contador
                if (text.includes('+')) {
                    const num = parseInt(text.replace(/\D/g, ''));
                    entry.target.dataset.suffix = '+';
                    animateCounter(entry.target, 0, num, 2000);
                } else if (text.includes('$')) {
                    const num = parseInt(text.replace(/\D/g, ''));
                    entry.target.dataset.suffix = 'M+';
                    entry.target.textContent = '$';
                    animateCounter(entry.target, 0, num, 2000);
                } else if (text.includes('%')) {
                    const num = parseInt(text.replace(/\D/g, ''));
                    entry.target.dataset.suffix = '%';
                    animateCounter(entry.target, 0, num, 2000);
                }
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

// ========================================
// SCROLL REVEAL (elementos aparecen al hacer scroll)
// ========================================
function initScrollReveal() {
    const elements = document.querySelectorAll('.project-card, .value-card, .cert-card, .mv-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// ========================================
// FILTRO DE PROYECTOS
// ========================================
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.tab-btn');
    
    // Actualizar botones activos
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filtrar proyectos con animación
    projects.forEach((project, index) => {
        project.style.opacity = '0';
        project.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            if (category === 'todos') {
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'scale(1)';
                }, 50);
            } else if (project.classList.contains(category)) {
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'scale(1)';
                }, 50);
            } else {
                setTimeout(() => {
                    project.style.display = 'none';
                }, 300);
            }
        }, index * 50);
    });
}

// ========================================
// HEADER CON SCROLL
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
            return;
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scroll hacia abajo - ocultar header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll hacia arriba - mostrar header
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // 80px para el header fijo
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                closeMenu();
            }
        });
    });
}

// ========================================
// DUPLICAR CONTENIDO DEL MARQUEE
// ========================================
function initMarquee() {
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const clone = marqueeContent.cloneNode(true);
        marqueeContent.parentElement.appendChild(clone);
    }
}

// ========================================
// VALIDACIÓN DE FORMULARIO
// ========================================
function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores
            const nombre = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const telefono = this.querySelector('input[type="tel"]').value;
            const mensaje = this.querySelector('textarea').value;
            
            // Validación básica
            if (!nombre || !email || !mensaje) {
                showNotification('Por favor completa todos los campos obligatorios', 'error');
                return;
            }
            
            // Simular envío exitoso (aquí conectarías con tu backend)
            showNotification('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.', 'success');
            
            // Limpiar formulario
            this.reset();
        });
    }
}

// ========================================
// SISTEMA DE NOTIFICACIONES
// ========================================
function showNotification(message, type = 'success') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : '⚠'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Agregar estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ========================================
// ORDENAR PROYECTOS POR INVERSIÓN
// ========================================
function sortProjects() {
    const grid = document.getElementById('projectsGrid');
    const projects = Array.from(grid.querySelectorAll('.project-card'));
    
    // Ordenar por monto (de mayor a menor)
    projects.sort((a, b) => {
        const montoA = parseInt(a.dataset.monto) || 0;
        const montoB = parseInt(b.dataset.monto) || 0;
        return montoB - montoA;
    });
    
    // Reorganizar en el DOM
    projects.forEach(project => grid.appendChild(project));
}

// ========================================
// LAZY LOADING DE IMÁGENES
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// AGREGAR ANIMACIÓN CSS PARA PARTÍCULAS
// ========================================
function addParticleAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0.3;
            }
            25% {
                transform: translateY(-20px) translateX(10px);
                opacity: 0.6;
            }
            50% {
                transform: translateY(-40px) translateX(-10px);
                opacity: 0.8;
            }
            75% {
                transform: translateY(-20px) translateX(5px);
                opacity: 0.6;
            }
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.8rem;
        }
        
        .notification-icon {
            font-size: 1.5rem;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 UNICRONOR - Sitio Web Iniciado');
    
    // Inicializar todas las funcionalidades
    addParticleAnimation();
    createParticles();
    initCounters();
    initScrollReveal();
    initHeaderScroll();
    initSmoothScroll();
    initMarquee();
    initContactForm();
    initLazyLoading();
    sortProjects();
    initGalleryFilters();
    initGalleryLazyLoad();
    initGalleryTransitions();
    
    // Agregar clases de transición al header
    const header = document.querySelector('header');
    header.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    
    console.log('✓ Partículas generadas');
    console.log('✓ Contadores animados listos');
    console.log('✓ Scroll reveal activado');
    console.log('✓ Galería inicializada');
    console.log('✓ Todas las funcionalidades cargadas');
});

// ========================================
// EVENTOS GLOBALES
// ========================================

// Prevenir cierre accidental del menú
document.addEventListener('click', function(e) {
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
    }
});

// Cerrar menú con tecla ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Actualizar año en footer automáticamente
window.addEventListener('load', function() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => el.textContent = currentYear);
});

// ========================================
// WHATSAPP FLOATING BUTTON
// ========================================

// Configuración de WhatsApp
const WHATSAPP_CONFIG = {
    phoneNumber: '51987815264', // Número de WhatsApp (sin + ni espacios)
    defaultMessage: '¡Hola! Estoy interesado en sus servicios de infraestructura.',
    companyName: 'UNICRONOR'
};

// Toggle del popup de chat
function toggleWhatsAppChat(event) {
    event.preventDefault();
    const popup = document.getElementById('whatsappChatPopup');
    const isActive = popup.classList.contains('active');
    
    if (isActive) {
        closeWhatsAppChat();
    } else {
        openWhatsAppChat();
    }
}

// Abrir popup de chat
function openWhatsAppChat() {
    const popup = document.getElementById('whatsappChatPopup');
    popup.classList.add('active');
    
    // Ocultar el badge de notificación
    const badge = document.querySelector('.whatsapp-notification-badge');
    if (badge) {
        badge.style.display = 'none';
    }
    
    // Agregar animación de entrada a los mensajes
    setTimeout(() => {
        const messages = popup.querySelectorAll('.whatsapp-message');
        messages.forEach((msg, index) => {
            msg.style.animation = `slideInLeft 0.3s ease ${index * 0.1}s forwards`;
        });
    }, 100);
}

// Cerrar popup de chat
function closeWhatsAppChat() {
    const popup = document.getElementById('whatsappChatPopup');
    popup.classList.remove('active');
}

// Enviar mensaje rápido
function sendQuickMessage(message) {
    openWhatsAppWithMessage(message);
}

// Abrir WhatsApp directamente
function openWhatsAppDirect() {
    openWhatsAppWithMessage(WHATSAPP_CONFIG.defaultMessage);
}

// Función para abrir WhatsApp con mensaje personalizado
function openWhatsAppWithMessage(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
    
    // Abrir en nueva ventana
    window.open(whatsappURL, '_blank');
    
    // Cerrar el popup
    closeWhatsAppChat();
    
    // Mostrar notificación
    showNotification('Redirigiendo a WhatsApp...', 'success');
}

// Cerrar popup al hacer clic fuera
document.addEventListener('click', function(event) {
    const popup = document.getElementById('whatsappChatPopup');
    const whatsappButton = document.querySelector('.whatsapp-button');
    
    if (popup && !popup.contains(event.target) && !whatsappButton.contains(event.target)) {
        closeWhatsAppChat();
    }
});

// Mostrar badge de notificación después de 5 segundos
setTimeout(() => {
    const badge = document.querySelector('.whatsapp-notification-badge');
    if (badge && !document.getElementById('whatsappChatPopup').classList.contains('active')) {
        badge.style.display = 'flex';
    }
}, 5000);

// Animación de entrada del botón de WhatsApp
window.addEventListener('load', function() {
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        setTimeout(() => {
            whatsappFloat.style.animation = 'slideInRight 0.5s ease forwards';
        }, 1000);
    }
});

// ========================================
// GALERÍA DE PROYECTOS
// ========================================

// Array con información de todas las imágenes de la galería
const galleryImages = [
    {
        src: 'images/gallery/campas-1.jpg',
        title: 'Ampliación S.E. Campas 220/138 kV',
        description: 'Montaje de equipos de alta tensión y estructuras soporte',
        category: 'subestaciones montaje'
    },
    {
        src: 'images/gallery/campas-2.jpg',
        title: 'S.E. Campas - Transformador',
        description: 'Instalación de transformador de potencia',
        category: 'subestaciones'
    },
    {
        src: 'images/gallery/chilca-1.jpg',
        title: 'Proyecto Chilca Uno BESS',
        description: 'Sistema de almacenamiento con baterías',
        category: 'subestaciones montaje'
    },
    {
        src: 'images/gallery/chilca-2.jpg',
        title: 'Chilca BESS - Conexión SEIN',
        description: 'Conexión al Sistema Eléctrico Interconectado Nacional 220 kV',
        category: 'montaje'
    },
    {
        src: 'images/gallery/huanuco-1.jpg',
        title: 'S.E. Huánuco - Ampliación 20 MVA',
        description: 'Instalación de celdas de conexión y equipos de protección',
        category: 'subestaciones'
    },
    {
        src: 'images/gallery/obras-civiles-1.jpg',
        title: 'Fundaciones para Pararrayos',
        description: 'Estructuras de soporte para equipos de alta tensión',
        category: 'obras-civiles'
    },
    {
        src: 'images/gallery/paita-1.jpg',
        title: 'Mejoramiento A.H. El Tablazo - Paita',
        description: 'Mejoramiento integral de calles y veredas',
        category: 'infraestructura'
    },
    {
        src: 'images/gallery/paita-2.jpg',
        title: 'Ciudad Blanca del Pescador - Paita',
        description: 'Construcción de veredas y mejoramiento vial',
        category: 'infraestructura'
    },
    {
        src: 'images/gallery/montaje-1.jpg',
        title: 'Montaje Electromecánico',
        description: 'Instalación de equipos de alta tensión',
        category: 'montaje'
    }
];

let currentLightboxIndex = 0;
let filteredImages = [...galleryImages];

// Inicializar filtros de galería
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Obtener categoría
            const filter = this.dataset.filter;
            
            // Filtrar galería
            filterGallery(filter);
        });
    });
}

// Filtrar galería por categoría
function filterGallery(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    let visibleCount = 0;
    
    galleryItems.forEach((item, index) => {
        const itemCategory = item.dataset.category;
        
        if (category === 'all' || itemCategory.includes(category)) {
            // Mostrar item con animación
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, index * 50);
            visibleCount++;
        } else {
            // Ocultar item
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
    
    // Actualizar contador
    updateGalleryCounter(visibleCount);
    
    // Actualizar array filtrado para lightbox
    if (category === 'all') {
        filteredImages = [...galleryImages];
    } else {
        filteredImages = galleryImages.filter(img => img.category.includes(category));
    }
}

// Actualizar contador de galería
function updateGalleryCounter(count) {
    const counter = document.getElementById('galleryCount');
    if (counter) {
        counter.textContent = count;
    }
}

// Abrir lightbox
function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    currentLightboxIndex = index;
    
    updateLightboxContent();
    lightbox.classList.add('active');
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

// Cerrar lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    
    // Restaurar scroll del body
    document.body.style.overflow = '';
}

// Navegar en lightbox
function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    
    // Loop circular
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = filteredImages.length - 1;
    } else if (currentLightboxIndex >= filteredImages.length) {
        currentLightboxIndex = 0;
    }
    
    updateLightboxContent();
}

// Actualizar contenido del lightbox
function updateLightboxContent() {
    const image = filteredImages[currentLightboxIndex];
    
    document.getElementById('lightboxImage').src = image.src;
    document.getElementById('lightboxTitle').textContent = image.title;
    document.getElementById('lightboxDescription').textContent = image.description;
    document.getElementById('lightboxCurrent').textContent = currentLightboxIndex + 1;
    document.getElementById('lightboxTotal').textContent = filteredImages.length;
}

// Cerrar lightbox con tecla ESC
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    }
});

// Cerrar lightbox al hacer clic fuera de la imagen
document.addEventListener('click', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && e.target === lightbox) {
        closeLightbox();
    }
});

// Lazy loading de imágenes de galería
function initGalleryLazyLoad() {
    const images = document.querySelectorAll('.gallery-image[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Agregar estilos de transición a items de galería
function initGalleryTransitions() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        item.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}