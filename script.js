const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.cursor-dot');
const terminalBody = document.getElementById('terminal-content');
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let dotX = 0, dotY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    if (cursor) {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
    }

    dotX += (mouseX - dotX) * 0.9;
    dotY += (mouseY - dotY) * 0.9;
    if (cursorDot) {
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
    }

    requestAnimationFrame(animateCursor);
}
animateCursor();

function runGlitchEffect(target) {
    const originalText = target.dataset.value || target.innerText;
    let iteration = 0;
    clearInterval(target._glitchInterval);
    target._glitchInterval = setInterval(() => {
        target.innerText = originalText.split("").map((letter, index) => {
            if (index < iteration) return originalText[index];
            if (letter === ' ' || letter === '_') return letter;
            return letters[Math.floor(Math.random() * letters.length)];
        }).join("");
        if (iteration >= originalText.length) {
            clearInterval(target._glitchInterval);
            target.innerText = originalText;
        }
        iteration += 1 / 2.5;
    }, 28);
}

function logToHUD(message) {
    if (!terminalBody) return;
    const line = document.createElement('code');
    line.textContent = `] ${message.toUpperCase()}`;
    terminalBody.appendChild(line);
    const codes = terminalBody.querySelectorAll('code');
    if (codes.length > 5) codes[0].remove();
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

const interactiveEls = document.querySelectorAll(
    '.glitch-text, .skill-tag, .top-nav a, .timeline-item, .project-summary, .cv-download-btn'
);

interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
        const glitchTarget = el.classList.contains('glitch-text')
            ? el
            : el.querySelector('.glitch-text, .p-name');

        if (glitchTarget) runGlitchEffect(glitchTarget);

        const label = el.dataset.value || el.querySelector('[data-value]')?.dataset.value || el.innerText.trim().slice(0, 30);
        logToHUD(`SCANNING: ${label}`);

        if (cursor) {
            cursor.style.width = '50px';
            cursor.style.height = '50px';
            cursor.style.borderColor = 'var(--yellow)';
            cursor.style.mixBlendMode = 'normal';
            cursor.style.background = 'rgba(232,176,31,0.08)';
        }
    });

    el.addEventListener('mouseleave', () => {
        if (cursor) {
            cursor.style.width = '32px';
            cursor.style.height = '32px';
            cursor.style.borderColor = 'var(--yellow)';
            cursor.style.mixBlendMode = 'difference';
            cursor.style.background = 'transparent';
        }
    });
});

document.querySelectorAll('.project-summary').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.project-item').forEach(el => el.classList.remove('active'));

        if (!isActive) {
            item.classList.add('active');
            const name = item.querySelector('.p-name')?.innerText || '';
            logToHUD(`LOADING: ${name}`);
        }
    });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


function updateTerminalClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    logToHUD(`SYS_CLOCK: ${h}:${m}:${s}`);
}

setTimeout(() => {
    logToHUD('PORTFOLIO_LOADED');
    setTimeout(() => updateTerminalClock(), 1500);
}, 800);

const sections = document.querySelectorAll('section, footer');
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id) logToHUD(`SECTION: ${id.toUpperCase()}`);
        }
    });
}, { threshold: 0.3 });

sections.forEach(s => scrollObserver.observe(s));