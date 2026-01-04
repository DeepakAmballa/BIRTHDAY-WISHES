// ===== FLOATING LOTUS PETALS BACKGROUND =====
function createFloatingPetals() {
    const container = document.getElementById('lotusPetals');
    const petalCount = 15;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('lotus-petal');
        petal.textContent = '🪷';
        
        // Random position
        petal.style.left = Math.random() * 100 + '%';
        petal.style.top = Math.random() * 100 + '%';
        
        // Random animation duration and delay
        petal.style.animationDuration = (10 + Math.random() * 10) + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(petal);
    }
}

// ===== CURSOR SPARKLE TRAIL =====
let lastSparkleTime = 0;
const sparkleInterval = 100; // milliseconds

document.addEventListener('mousemove', (e) => {
    const currentTime = Date.now();
    
    if (currentTime - lastSparkleTime > sparkleInterval) {
        createSparkle(e.pageX, e.pageY);
        lastSparkleTime = currentTime;
    }
});

function createSparkle(x, y) {
    const trail = document.getElementById('cursorTrail');
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle-particle');
    
    const emojis = ['✨', '💕', '🌸', '💖', '⭐'];
    sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    
    trail.appendChild(sparkle);
    
    // Remove after animation
    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

// ===== TYPING ANIMATION FOR LOVE MESSAGE =====
function typeMessage() {
    const messageElement = document.getElementById('loveMessage');
    
    // Message already has fade-in animations in CSS
    // This is just to add a smooth entrance effect
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(messageElement);
}

// ===== INTERACTIVE CLICK HEARTS =====
const interactiveArea = document.getElementById('interactiveArea');

interactiveArea.addEventListener('click', (e) => {
    createClickHeart(e);
});

// Also work on touch devices
interactiveArea.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    createClickHeart({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
});

function createClickHeart(e) {
    const rect = interactiveArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '🌸', '✨'];
    
    // Create multiple hearts for explosion effect
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('click-heart');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            
            heart.style.left = x + (Math.random() * 40 - 20) + 'px';
            heart.style.top = y + (Math.random() * 40 - 20) + 'px';
            
            interactiveArea.appendChild(heart);
            
            // Remove after animation
            setTimeout(() => {
                heart.remove();
            }, 1500);
        }, i * 100);
    }
}

// ===== CLICK HEARTS ON ENTIRE PAGE =====
document.body.addEventListener('click', (e) => {
    // Skip if clicking inside interactive area (to avoid double hearts)
    if (e.target.closest('#interactiveArea')) return;
    
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️'];
    const heart = document.createElement('div');
    heart.classList.add('sparkle-particle');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.fontSize = '30px';
    
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    
    document.getElementById('cursorTrail').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
});

// ===== SMOOTH SCROLL WITH OFFSET =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== FADE IN FINAL MESSAGE ON SCROLL =====
function setupScrollAnimations() {
    const finalMessage = document.getElementById('finalMessage');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.5 });
    
    if (finalMessage) {
        observer.observe(finalMessage);
    }
}

// ===== LOTUS BOUQUET ROTATION ON HOVER =====
function setupBouquetInteractions() {
    const lotusFlowers = document.querySelectorAll('.lotus-flower');
    
    lotusFlowers.forEach((flower, index) => {
        flower.addEventListener('mouseenter', () => {
            flower.style.zIndex = '100';
        });
        
        flower.addEventListener('mouseleave', () => {
            flower.style.zIndex = index === 0 ? '5' : '1';
        });
    });
}

// ===== PARTICLE SYSTEM FOR BACKGROUND =====
function createMagicParticles() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = 'rgba(255, 105, 180, 0.6)';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 10px rgba(255, 105, 180, 0.8)';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `floatPetal ${10 + Math.random() * 10}s infinite ease-in-out`;
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            section.appendChild(particle);
        }
    });
}

// ===== RAINBOW GLOW EFFECT ON SCROLL =====
let scrollTimeout;
window.addEventListener('scroll', () => {
    document.body.style.transition = 'filter 0.3s ease';
    document.body.style.filter = 'brightness(1.05)';
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        document.body.style.filter = 'brightness(1)';
    }, 300);
});

// ===== INITIALIZE ALL FEATURES =====
window.addEventListener('DOMContentLoaded', () => {
    createFloatingPetals();
    typeMessage();
    setupScrollAnimations();
    setupBouquetInteractions();
    createMagicParticles();
    
    console.log('💖 Birthday website loaded with love! 🌸');
});

// ===== PREVENT CONTEXT MENU ON MOBILE FOR BETTER TOUCH EXPERIENCE =====
interactiveArea.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// ===== ORIENTATION CHANGE HANDLER =====
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// ===== KONAMI CODE EASTER EGG (Optional Fun Feature) =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-8);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        triggerLoveExplosion();
        konamiCode = [];
    }
});

function triggerLoveExplosion() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            const heart = document.createElement('div');
            heart.classList.add('sparkle-particle');
            heart.textContent = '💖';
            heart.style.fontSize = '40px';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            
            document.getElementById('cursorTrail').appendChild(heart);
            
            setTimeout(() => heart.remove(), 2000);
        }, i * 50);
    }
}

// ===== DYNAMIC BACKGROUND COLOR SHIFT =====
let hue = 0;
function animateBackground() {
    hue = (hue + 0.1) % 360;
    // Subtle background animation - disabled by default to keep it gentle
    // Uncomment below if you want a very subtle shifting effect
    // document.body.style.filter = `hue-rotate(${hue * 0.05}deg)`;
    requestAnimationFrame(animateBackground);
}
// animateBackground(); // Uncomment to enable

// ===== LOADING SCREEN (Optional) =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});
