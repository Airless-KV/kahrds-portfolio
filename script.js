/* --- script.js --- */

const body = document.body;
const colorBtn = document.getElementById('color-toggle');
const modeBtn = document.getElementById('mode-toggle');
const menuBtn = document.getElementById('menu-toggle');
const navLinksList = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-link');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function prefersReducedMotion() {
    return reducedMotionQuery.matches;
}

function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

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

    if (modeBtn) {
        modeBtn.textContent = isTerminal ? '🖥️ NORMAL' : '🖥️ TERMINAL';
        modeBtn.setAttribute('aria-pressed', String(isTerminal));
    }

    if (colorBtn) {
        if (isTerminal) {
            colorBtn.textContent = isAltColor ? '🟧 AMBER' : '🟩 GREEN';
        } else {
            colorBtn.textContent = isAltColor ? '🌙 DARK' : '☀️ LIGHT';
        }
        colorBtn.setAttribute('aria-pressed', String(isAltColor));
    }

    if (themeColorMeta) {
        if (isTerminal) {
            themeColorMeta.setAttribute('content', isAltColor ? '#0d0903' : '#070b07');
        } else {
            themeColorMeta.setAttribute('content', isAltColor ? '#0b1120' : '#2563eb');
        }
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
    const closeMobileMenu = () => {
        navLinksList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
        const isOpen = navLinksList.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinksList.classList.contains('open')) {
            closeMobileMenu();
            menuBtn.focus();
        }
    });

    document.addEventListener('click', (e) => {
        if (
            navLinksList.classList.contains('open') &&
            !navLinksList.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            closeMobileMenu();
        }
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

const ageEl = document.getElementById('dynamic-age');
if (ageEl && ageEl.dataset.dob) {
    const parts = ageEl.dataset.dob.split('-').map(Number);
    if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
        const [birthYear, birthMonth, birthDay] = parts;
        const now = new Date();
        let age = now.getFullYear() - birthYear;
        const beforeBirthday =
            now.getMonth() + 1 < birthMonth ||
            (now.getMonth() + 1 === birthMonth && now.getDate() < birthDay);
        if (beforeBirthday) age -= 1;
        ageEl.textContent = String(age);
    }
}

// =========================================
// 4. PROJECT CATEGORY FILTERS
// =========================================
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');

function filterProjects(category) {
    filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    projectCards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !matches);
    });

    document.dispatchEvent(new CustomEvent('portfolio:filters-updated'));
}

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => filterProjects(btn.dataset.filter));
});

// =========================================
// 5. PROJECT IMAGE CAROUSELS & LIGHTBOX
// =========================================
const lightbox = document.getElementById('img-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev = lightbox?.querySelector('.lightbox-nav.prev');
const lightboxNext = lightbox?.querySelector('.lightbox-nav.next');
const lightboxCloseEls = lightbox?.querySelectorAll('[data-lightbox-close]');

let lightboxSlides = [];
let lightboxProject = '';
let lightboxIndex = 0;
let lastFocusedBeforeLightbox = null;

function renderLightbox() {
    if (!lightboxImg || lightboxSlides.length === 0) return;
    lightboxIndex = (lightboxIndex + lightboxSlides.length) % lightboxSlides.length;
    const currentSlide = lightboxSlides[lightboxIndex];
    lightboxImg.src = currentSlide.src;
    lightboxImg.alt = currentSlide.alt;
    if (lightboxCaption) {
        lightboxCaption.textContent = lightboxProject
            ? `${lightboxProject} — ${currentSlide.alt}`
            : currentSlide.alt;
    }
    if (lightboxCounter) {
        lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxSlides.length}`;
    }
    const singleSlide = lightboxSlides.length <= 1;
    if (lightboxPrev) lightboxPrev.hidden = singleSlide;
    if (lightboxNext) lightboxNext.hidden = singleSlide;
}

function openLightbox(slides, startIndex, projectName) {
    if (!lightbox || slides.length === 0) return;
    lastFocusedBeforeLightbox = document.activeElement;
    lightboxSlides = slides;
    lightboxProject = projectName || '';
    lightboxIndex = startIndex;
    renderLightbox();
    lightbox.removeAttribute('hidden');
    body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close')?.focus();
}

function closeLightbox() {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    lightbox.setAttribute('hidden', '');
    body.style.overflow = '';
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
        lastFocusedBeforeLightbox.focus();
    }
}

if (lightbox) {
    lightboxPrev?.addEventListener('click', () => {
        lightboxIndex -= 1;
        renderLightbox();
    });

    lightboxNext?.addEventListener('click', () => {
        lightboxIndex += 1;
        renderLightbox();
    });

    lightboxCloseEls?.forEach((el) => {
        el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.hasAttribute('hidden')) return;
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            lightboxIndex -= 1;
            renderLightbox();
        } else if (e.key === 'ArrowRight') {
            lightboxIndex += 1;
            renderLightbox();
        }
    });
}

function initSliders() {
    const sliders = document.querySelectorAll('.img-slider');

    sliders.forEach((slider) => {
        const slides = Array.from(slider.querySelectorAll('.slide-img'));
        const prevBtn = slider.querySelector('.slider-btn.prev');
        const nextBtn = slider.querySelector('.slider-btn.next');
        const counter = slider.querySelector('.slide-counter');
        const intervalMs = Number(slider.dataset.interval) || 4000;
        const parentCard = slider.closest('.project-card');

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

        function canAutoAdvance() {
            return (
                slides.length > 1 &&
                !prefersReducedMotion() &&
                !document.hidden &&
                !(parentCard && parentCard.classList.contains('is-hidden'))
            );
        }

        function startTimer() {
            if (!canAutoAdvance() || timerId !== null) return;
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
                e.stopPropagation();
                stopTimer();
                renderSlide(currentIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                stopTimer();
                renderSlide(currentIndex + 1);
            });
        }

        slider.addEventListener('click', (e) => {
            if (e.target.closest('.slider-btn')) return;
            stopTimer();
            openLightbox(slides, currentIndex, slider.dataset.project);
        });

        slider.addEventListener('mouseenter', stopTimer);
        slider.addEventListener('mouseleave', startTimer);
        slider.addEventListener('focusin', stopTimer);
        slider.addEventListener('focusout', startTimer);

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopTimer();
            } else {
                startTimer();
            }
        });

        document.addEventListener('portfolio:filters-updated', () => {
            if (parentCard && parentCard.classList.contains('is-hidden')) {
                stopTimer();
            } else {
                startTimer();
            }
        });

        reducedMotionQuery.addEventListener?.('change', () => {
            if (prefersReducedMotion()) {
                stopTimer();
            } else {
                startTimer();
            }
        });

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

const SHELL_COMMANDS = [
    'help',
    'whoami',
    'neofetch',
    'skills',
    'projects',
    'pro',
    'leisure',
    'theme',
    'goto',
    'open',
    'email',
    'clear'
];

const PROJECT_REPOS = {
    openchamber: 'https://github.com/Airless-KV/OpenChamber',
    polysnake: 'https://github.com/Airless-KV/PolySnake',
    deadzone: 'https://github.com/Airless-KV/touchscreen-deadzone-filter',
    lagim: 'https://github.com/James-Ant/Group3-FINALS',
    portfolio: 'https://github.com/Airless-KV/kahrds-portfolio'
};

function appendShellLine(text, className = '') {
    if (!shellOutput) return;
    const line = document.createElement('div');
    if (className) line.className = className;
    line.textContent = text;
    shellOutput.appendChild(line);
    shellOutput.scrollTop = shellOutput.scrollHeight;
}

async function copyEmailToClipboard() {
    try {
        await navigator.clipboard.writeText(TARGET_EMAIL);
        return true;
    } catch {
        return false;
    }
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
            appendShellLine('Commands: whoami | neofetch | skills | projects | pro | leisure | theme <light|dark|green|amber> | goto <home|about|projects|contact> | open <project> | email | clear');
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
            scrollToSection('projects');
            break;
        case 'pro':
            showTrack('academic');
            scrollToSection('about');
            appendShellLine('Switched About section to [ PROFESSIONAL_MODE ].');
            break;
        case 'leisure':
            showTrack('leisure');
            scrollToSection('about');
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
                scrollToSection(arg);
                appendShellLine(`Navigated to #${arg}.`);
            } else {
                appendShellLine('Usage: goto <home|about|projects|contact>', 'shell-line-err');
            }
            break;
        case 'open':
            if (PROJECT_REPOS[arg]) {
                window.open(PROJECT_REPOS[arg], '_blank', 'noopener,noreferrer');
                appendShellLine(`Opening ${PROJECT_REPOS[arg]}...`);
            } else {
                appendShellLine(`Usage: open <${Object.keys(PROJECT_REPOS).join('|')}>`, 'shell-line-err');
            }
            break;
        case 'email':
            copyEmailToClipboard().then((copied) => {
                appendShellLine(
                    copied
                        ? `Copied ${TARGET_EMAIL} to clipboard.`
                        : `Email: ${TARGET_EMAIL}`
                );
            });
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
        if (e.key === 'Tab') {
            e.preventDefault();
            const current = shellInput.value.trim().toLowerCase();
            if (!current || current.includes(' ')) return;
            const matches = SHELL_COMMANDS.filter((c) => c.startsWith(current));
            if (matches.length === 1) {
                shellInput.value = `${matches[0]} `;
            } else if (matches.length > 1) {
                appendShellLine(`Matches: ${matches.join(' | ')}`);
            }
        } else if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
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
        const copied = await copyEmailToClipboard();
        copyEmailBtn.textContent = copied ? 'Copied!' : TARGET_EMAIL;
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
            formStatus.textContent = `Opening your mail client for ${TARGET_EMAIL}... (If nothing opens, use Copy Email above.)`;
        }

        window.location.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    });
}
