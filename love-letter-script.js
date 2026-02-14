// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartCount = 20;
    const heartSymbols = ['♥', '💕', '💖', '💗', '💝', '❤'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (12 + Math.random() * 8) + 's';
        heartsContainer.appendChild(heart);
    }
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Sparkle effect on scroll
let sparkleInterval;
window.addEventListener('scroll', () => {
    clearTimeout(sparkleInterval);
    sparkleInterval = setTimeout(() => {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `position:fixed;left:${Math.random()*window.innerWidth}px;top:${Math.random()*window.innerHeight}px;width:4px;height:4px;background:#d4a5a5;border-radius:50%;pointer-events:none;z-index:9999;box-shadow:0 0 10px #d4a5a5`;
        document.body.appendChild(sparkle);
        setTimeout(() => { sparkle.style.transition = 'all 1s'; sparkle.style.opacity = '0'; sparkle.style.transform = 'scale(3)'; }, 10);
        setTimeout(() => sparkle.remove(), 1000);
    }, 100);
});

// Animate elements on scroll
const observerOptions = { threshold: 0.3, rootMargin: '0px' };

const photoFrames = document.querySelectorAll('.photo-frame');
const photoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        }
    });
}, observerOptions);

photoFrames.forEach(frame => {
    frame.style.cssText = 'opacity:0;transform:translateY(30px) scale(0.95);transition:all 0.6s ease-out';
    photoObserver.observe(frame);
    frame.addEventListener('mouseenter', () => frame.style.transform = 'translateY(-15px) rotate(2deg)');
    frame.addEventListener('mouseleave', () => frame.style.transform = 'translateY(0) rotate(0deg)');
});

// Animate reasons
const reasonItems = document.querySelectorAll('.reason-item');
const reasonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, observerOptions);

reasonItems.forEach((item, index) => {
    item.style.cssText = `opacity:0;transform:translateX(${index % 2 === 0 ? '-50px' : '50px'});transition:all 0.8s ease-out ${index * 0.1}s`;
    reasonObserver.observe(item);
});

// Animate timeline
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

timelineItems.forEach((item, index) => {
    item.style.cssText = `opacity:0;transform:translateY(30px);transition:all 0.8s ease-out ${index * 0.2}s`;
    timelineObserver.observe(item);
});

// Animate promises
const promiseItems = document.querySelectorAll('.promise-item');
const promiseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, observerOptions);

promiseItems.forEach((item, index) => {
    item.style.cssText = `opacity:0;transform:translateX(-30px);transition:all 0.6s ease-out ${index * 0.15}s`;
    promiseObserver.observe(item);
});

// Parallax heart
const illuminatedHeart = document.querySelector('.illuminated-heart');
if (illuminatedHeart) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        illuminatedHeart.style.transform = `translateY(${scrolled * 0.2}px) scale(${1 + scrolled * 0.0002})`;
    });
}

// Falling petals
const style = document.createElement('style');
style.textContent = '@keyframes fallPetal{0%{transform:translateY(0) rotate(0deg);opacity:0.6}50%{transform:translateY(50vh) rotate(180deg);opacity:0.8}100%{transform:translateY(100vh) rotate(360deg);opacity:0}}';
document.head.appendChild(style);

function createFallingPetal() {
    if (Math.random() > 0.7) {
        const petal = document.createElement('div');
        petal.textContent = '🌹';
        petal.style.cssText = `position:fixed;left:${Math.random()*100}%;top:-50px;font-size:${Math.random()*1.5+1}rem;opacity:0.6;pointer-events:none;z-index:9999;animation:fallPetal ${5+Math.random()*3}s linear forwards`;
        document.body.appendChild(petal);
        setTimeout(() => petal.remove(), 8000);
    }
}

setInterval(createFallingPetal, 3000);

// Seal hover effects
document.querySelectorAll('.seal, .seal-design').forEach(seal => {
    seal.addEventListener('mouseenter', () => seal.style.transform = 'scale(1.15)');
    seal.addEventListener('mouseleave', () => seal.style.transform = 'scale(1)');
});

// Initialize
createFloatingHearts();

// Console love message
console.log('%c❤ For My Beloved Blessings ❤', 'font-size: 24px; color: #8b4545; font-weight: bold;');
console.log('%cMade with love and code 💝', 'font-size: 14px; color: #b87f7f; font-style: italic;');
