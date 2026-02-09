const typingTexts = [
    '人生是旷野，不是轨道',
    '好奇害死猫，但满足感会让它复活',
    '期待和有趣的人打破生活的麻木',
    'ENTP的脑洞，你永远猜不到',
    '台球2.5档，桌游体验官',
    '用心生活，认真玩耍'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

function typeText() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }

    setTimeout(typeText, typeSpeed);
}

typeText();

const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            if (entry.target.classList.contains('skill-card')) {
                const skillValue = entry.target.dataset.skill;
                const progressBar = entry.target.querySelector('.skill-progress');
                setTimeout(() => {
                    progressBar.style.width = `${skillValue}%`;
                }, 200);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .hobby-card, .people-item, .about-content, .quote-content').forEach(el => {
    observer.observe(el);
});

const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeInUp 0.8s ease forwards;
    }
`;
document.head.appendChild(style);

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
