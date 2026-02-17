// ==================== MODAL FUNCTIONALITY ====================
const modal = document.getElementById('statsModal');
const showStatsBtn = document.getElementById('showStats');
const closeBtn = document.getElementById('closeModal');

// Abrir modal
showStatsBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    animateStats();
});

// Cerrar modal con X
closeBtn.addEventListener('click', closeModal);

// Cerrar modal clickeando fuera
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Función para cerrar modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Cerrar con tecla ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// ==================== ANIMACIÓN DE ESTADÍSTICAS ====================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach((stat, index) => {
        const text = stat.textContent;
        const hasPlus = text.includes('+');
        const hasPercent = text.includes('%');
        const numericValue = parseFloat(text.replace(/[^0-9.]/g, ''));

        let currentValue = 0;
        const increment = numericValue / 50;
        const duration = 1500;
        const stepTime = duration / 50;

        stat.textContent = '0';

        const timer = setInterval(() => {
            currentValue += increment;

            if (currentValue >= numericValue) {
                currentValue = numericValue;
                clearInterval(timer);
            }

            let displayValue = Math.floor(currentValue);

            if (hasPercent) {
                displayValue = currentValue.toFixed(1);
                stat.textContent = displayValue + '%';
            } else if (hasPlus) {
                stat.textContent = displayValue.toLocaleString() + '+';
            } else {
                stat.textContent = displayValue.toLocaleString();
            }
        }, stepTime);
    });
}

// ==================== INTERACCIÓN CON POSTS ====================
// Animación al hacer hover en los posts de Twitter
const twitterPosts = document.querySelectorAll('.twitter-post');

twitterPosts.forEach(post => {
    post.addEventListener('mouseenter', function() {
        this.style.borderLeft = '4px solid #1DA1F2';
    });

    post.addEventListener('mouseleave', function() {
        this.style.borderLeft = 'none';
    });
});

// Animación de "me gusta" en Instagram
const likeButton = document.querySelector('.action-icon');
let liked = false;

if (likeButton) {
    likeButton.addEventListener('click', function() {
        if (!liked) {
            this.style.color = '#E1306C';
            this.style.transform = 'scale(1.3)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            liked = true;
        } else {
            this.style.color = 'inherit';
            liked = false;
        }
    });
}

// ==================== EFECTOS VISUALES ADICIONALES ====================
// Efecto de parallax suave en el scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.eslogan-card, .instagram-post, .twitter-post');

    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed / 10);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ==================== COPIAR TEXTOS AL CLIPBOARD ====================
// Funcionalidad para copiar los textos de los posts
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('✓ Texto copiado al portapapeles');
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
};

// Agregar botones de copiar a cada post de Twitter
twitterPosts.forEach(post => {
    const twitterText = post.querySelector('.twitter-text');

    twitterText.addEventListener('dblclick', function() {
        const text = this.textContent.trim();
        copyToClipboard(text);
    });
});

// ==================== NOTIFICACIONES ====================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4A90E2;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);

// ==================== INICIALIZACIÓN ====================
console.log('🚀 Campaña Digital Cargada');
console.log('💡 Tip: Doble clic en los textos de Twitter para copiarlos');
console.log('📊 Haz clic en "Ver Análisis" para ver las estadísticas proyectadas');