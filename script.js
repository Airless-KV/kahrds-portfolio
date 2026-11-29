/* --- script.js --- */

const body = document.body;
const colorBtn = document.getElementById('color-toggle');
const modeBtn = document.getElementById('mode-toggle');
const menuBtn = document.getElementById('menu-toggle');
const navLinksList = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-link');

// =========================================
// 1. THEME & LAYOUT PERSISTENCE
// =========================================
function applySavedPreferences() {
    if (localStorage.getItem('layout') === 'terminal') {
        body.classList.add('terminal-mode');
    }

    if (localStorage.getItem('colorScheme') === 'dark') {
        body.classList.add('dark-mode');
        body.classList.add('amber-mode');
    }

    updateToggleLabels();
}

function updateToggleLabels() {
    const isTerminal = body.classList.contains('terminal-mode');
    const isAltColor = body.classList.contains('dark-mode') || body.classList.contains('amber-mode');

    modeBtn.textContent = isTerminal ? '🖥️ NORMAL' : '🖥️ TERMINAL';

    if (isTerminal) {
        colorBtn.textContent = isAltColor ? '🟧 AMBER' : '🟩 GREEN';
    } else {
        colorBtn.textContent = isAltColor ? '🌙 DARK' : '☀️ LIGHT';
    }
}

function setLayoutMode(mode) {
    const useTerminal = mode === 'terminal';
    body.classList.toggle('terminal-mode', useTerminal);
    localStorage.setItem('layout', useTerminal ? 'terminal' : 'normal');
    updateToggleLabels();
}

function setColorScheme(scheme) {
    const useAlt = scheme === 'dark' || scheme === 'amber';
    body.classList.toggle('dark-mode', useAlt);
    body.classList.toggle('amber-mode', useAlt);
    localStorage.setItem('colorScheme', useAlt ? 'dark' : 'light');
    updateToggleLabels();
}

modeBtn.addEventListener('click', () => {
    const nextMode = body.classList.contains('terminal-mode') ? 'normal' : 'terminal';
    setLayoutMode(nextMode);
});

colorBtn.addEventListener('click', () => {
    const nextColor = body.classList.contains('dark-mode') ? 'light' : 'dark';
    setColorScheme(nextColor);
});

applySavedPreferences();

// =========================================
// 2. MOBILE NAVIGATION & ACTIVE SECTION
// =========================================
if (menuBtn && navLinksList) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinksList.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navLinksList.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

const observedSections = document.querySelectorAll('#home, #about, #projects, #contact');
if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            });
        },
        { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach((sec) => navObserver.observe(sec));
}

// =========================================
// 3. PROFESSIONAL / LEISURE MODE SWITCHER
// =========================================
const forkButtons = document.querySelectorAll('.fork-btn[data-track]');
const proStack = document.getElementById('professional-stack');
const leisureStack = document.getElementById('leisure-stack');

function showTrack(mode) {
    const isAcademic = mode === 'academic';

    if (proStack) proStack.style.display = isAcademic ? 'block' : 'none';
    if (leisureStack) leisureStack.style.display = isAcademic ? 'none' : 'block';

    forkButtons.forEach((btn) => {
        const active = btn.dataset.track === (isAcademic ? 'academic' : 'leisure');
        btn.classList.toggle('active-fork', active);
        btn.setAttribute('aria-selected', String(active));
    });
}

forkButtons.forEach((btn) => {
    btn.addEventListener('click', () => showTrack(btn.dataset.track));
});

// =========================================
// 4. PROJECT CATEGORY FILTERS
// =========================================
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');

function filterProjects(category) {
    filterButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    projectCards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !matches);
    });
}

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => filterProjects(btn.dataset.filter));
});

// =========================================
// 5. PROJECT IMAGE CAROUSELS
// =========================================
function initSliders() {
    const sliders = document.querySelectorAll('.img-slider');

    sliders.forEach((slider) => {
        const slides = Array.from(slider.querySelectorAll('.slide-img'));
        const prevBtn = slider.querySelector('.slider-btn.prev');
        const nextBtn = slider.querySelector('.slider-btn.next');
        const counter = slider.querySelector('.slide-counter');
        const intervalMs = Number(slider.dataset.interval) || 4000;

        if (slides.length === 0) return;

        let currentIndex = 0;
        let timerId = null;

        function renderSlide(index) {
            currentIndex = (index + slides.length) % slides.length;
            slides.forEach((img, idx) => {
                img.classList.toggle('active', idx === currentIndex);
            });
            if (counter) {
                counter.textContent = `${currentIndex + 1} / ${slides.length}`;
            }
        }

        function startTimer() {
            if (slides.length <= 1 || timerId !== null) return;
            timerId = window.setInterval(() => renderSlide(currentIndex + 1), intervalMs);
        }

        function stopTimer() {
            if (timerId !== null) {
                window.clearInterval(timerId);
                timerId = null;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                stopTimer();
                renderSlide(currentIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                stopTimer();
                renderSlide(currentIndex + 1);
            });
        }

        slider.addEventListener('mouseenter', stopTimer);
        slider.addEventListener('mouseleave', startTimer);
        slider.addEventListener('focusin', stopTimer);
        slider.addEventListener('focusout', startTimer);

        renderSlide(0);
        startTimer();
    });
}

initSliders();

// =========================================
// 6. INTERACTIVE MINI SHELL
// =========================================
const shellToggle = document.getElementById('shell-toggle');
const miniShell = document.getElementById('mini-shell');
const shellForm = document.getElementById('shell-form');
const shellInput = document.getElementById('shell-input');
const shellOutput = document.getElementById('shell-output');
const shellChips = document.querySelectorAll('.shell-chip[data-cmd]');
const cmdHistory = [];
let historyCursor = -1;

function appendShellLine(text, className = '') {
    if (!shellOutput) return;
    const line = document.createElement('div');
    if (className) line.className = className;
    line.textContent = text;
    shellOutput.appendChild(line);
    shellOutput.scrollTop = shellOutput.scrollHeight;
}

function runShellCommand(rawCommand) {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    cmdHistory.unshift(trimmed);
    historyCursor = -1;
    appendShellLine(`kahrd@portfolio:~$ ${trimmed}`, 'shell-line-cmd');

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1] || '';

    switch (cmd) {
        case 'help':
            appendShellLine('Commands: whoami | neofetch | skills | projects | pro | leisure | theme <light|dark|green|amber> | goto <home|about|projects|contact> | clear');
            break;
        case 'whoami':
            appendShellLine('Sebastian Kahrd D. Viriña (Airless-KV) — 2nd-year BSCS @ LSPU-SPCC, Liliw, Laguna');
            break;
        case 'neofetch':
            appendShellLine('OS: Linux | Focus: Godot 4.7 · Unity 6 · C# / .NET · Python evdev/uinput');
            appendShellLine('Stack: C#, .NET, Godot, Unity, Python, Java, Linux, Bash, SQLite, HTML5, CSS3, JS, Git');
            break;
        case 'skills':
            appendShellLine('Hard Skills: C#, .NET, Godot, Unity, Python, Java, Linux, Bash, SQLite, HTML5, CSS3, JS, Git');
            break;
        case 'projects':
            appendShellLine('Featured: OpenChamber (Godot/C#) · PolySnake (Unity 6) · touchscreen-deadzone-filter (Linux) · Lagim · Portfolio');
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            break;
        case 'pro':
            showTrack('academic');
            appendShellLine('Switched About section to [ PROFESSIONAL_MODE ].');
            break;
        case 'leisure':
            showTrack('leisure');
            appendShellLine('Switched About section to [ LEISURE_MODE ].');
            break;
        case 'theme':
            if (arg === 'light') {
                setLayoutMode('normal');
                setColorScheme('light');
                appendShellLine('Theme set to Normal Light.');
            } else if (arg === 'dark') {
                setLayoutMode('normal');
                setColorScheme('dark');
                appendShellLine('Theme set to Normal Dark.');
            } else if (arg === 'green') {
                setLayoutMode('terminal');
                setColorScheme('light');
                appendShellLine('Theme set to Terminal Green CRT.');
            } else if (arg === 'amber') {
                setLayoutMode('terminal');
                setColorScheme('amber');
                appendShellLine('Theme set to Terminal Amber CRT.');
            } else {
                appendShellLine('Usage: theme <light|dark|green|amber>', 'shell-line-err');
            }
            break;
        case 'goto':
            if (['home', 'about', 'projects', 'contact'].includes(arg)) {
                document.getElementById(arg)?.scrollIntoView({ behavior: 'smooth' });
                appendShellLine(`Navigated to #${arg}.`);
            } else {
                appendShellLine('Usage: goto <home|about|projects|contact>', 'shell-line-err');
            }
            break;
        case 'clear':
            if (shellOutput) shellOutput.innerHTML = '';
            break;
        default:
            appendShellLine(`Command not found: ${cmd}. Try 'help'.`, 'shell-line-err');
    }
}

if (shellToggle && miniShell) {
    shellToggle.addEventListener('click', () => {
        const willOpen = miniShell.hasAttribute('hidden');
        if (willOpen) {
            miniShell.removeAttribute('hidden');
            shellToggle.setAttribute('aria-expanded', 'true');
            shellInput?.focus();
        } else {
            miniShell.setAttribute('hidden', '');
            shellToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

if (shellForm && shellInput) {
    shellForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runShellCommand(shellInput.value);
        shellInput.value = '';
    });

    shellInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
            e.preventDefault();
            historyCursor = Math.min(historyCursor + 1, cmdHistory.length - 1);
            shellInput.value = cmdHistory[historyCursor];
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            historyCursor = Math.max(historyCursor - 1, -1);
            shellInput.value = historyCursor === -1 ? '' : cmdHistory[historyCursor];
        }
    });
}

shellChips.forEach((chip) => {
    chip.addEventListener('click', () => runShellCommand(chip.dataset.cmd));
});

// =========================================
// 7. CONTACT FORM & EMAIL COPY
// =========================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const copyEmailBtn = document.getElementById('copy-email-btn');
const TARGET_EMAIL = 'sebastiankahrdvirina@gmail.com';

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(TARGET_EMAIL);
            copyEmailBtn.textContent = 'Copied!';
        } catch {
            copyEmailBtn.textContent = TARGET_EMAIL;
        }
        window.setTimeout(() => {
            copyEmailBtn.textContent = 'Copy Email';
        }, 2000);
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';

        const subject = `Portfolio Contact from ${name}`;
        const emailBody = `Name: ${name}\r\nEmail: ${email}\r\n-------------------------\r\n${message}`;

        if (formStatus) {
            formStatus.textContent = `Opening your mail client for ${TARGET_EMAIL}...`;
        }

        window.location.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    });
}
