/* --- script.js (Final Version) --- */

// 1. DOM Elements
const colorBtn = document.getElementById('color-toggle');
const modeBtn = document.getElementById('mode-toggle');
const body = document.body;

// --- 2. LOAD SAVED SETTINGS ---

// A. Check Layout (Normal vs Terminal)
if (localStorage.getItem('layout') === 'terminal') {
    body.classList.add('terminal-mode');
    modeBtn.textContent = '🖥️ NORMAL';
} else {
    modeBtn.textContent = '🖥️ TERMINAL';
}

// B. Check Color (Dark/Amber vs Light/Green)
const savedColor = localStorage.getItem('colorScheme');
if (savedColor === 'dark') {
    body.classList.add('dark-mode'); // For Normal
    body.classList.add('amber-mode'); // For Terminal
    updateColorBtnText();
} else {
    updateColorBtnText();
}

// --- 3. BUTTON LISTENERS (Theme Toggles) ---

// Toggle Layout
modeBtn.addEventListener('click', () => {
    body.classList.toggle('terminal-mode');
    
    if (body.classList.contains('terminal-mode')) {
        modeBtn.textContent = '🖥️ NORMAL';
        localStorage.setItem('layout', 'terminal');
    } else {
        modeBtn.textContent = '🖥️ TERMINAL';
        localStorage.setItem('layout', 'normal');
    }
    updateColorBtnText();
});

// Toggle Color
colorBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode'); 
    body.classList.toggle('amber-mode');
    
    // Save state
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('colorScheme', 'dark');
    } else {
        localStorage.setItem('colorScheme', 'light');
    }
    updateColorBtnText();
});

// Helper to update button text based on current mode
function updateColorBtnText() {
    const isTerminal = body.classList.contains('terminal-mode');
    const isDark = body.classList.contains('dark-mode') || body.classList.contains('amber-mode');

    if (isTerminal) {
        colorBtn.textContent = isDark ? '🟧 AMBER' : '🟩 GREEN';
    } else {
        colorBtn.textContent = isDark ? '🌙 DARK' : '☀️ LIGHT';
    }
}

// --- 4. MODE SWITCHER (The Fork Logic) ---
// Renamed to 'showTrack' to match your HTML onclick="showTrack(...)"
function showTrack(mode) {
    const proStack = document.getElementById('professional-stack');
    const leisureStack = document.getElementById('leisure-stack');
    const buttons = document.querySelectorAll('.fork-btn');

    // 1. Reset Buttons (remove active class from all)
    buttons.forEach(btn => btn.classList.remove('active-fork'));

    // 2. Logic to Show/Hide
    // HTML sends 'academic', so we check for that
    if (mode === 'academic') {
        proStack.style.display = 'block';
        leisureStack.style.display = 'none';
        buttons[0].classList.add('active-fork'); // Highlights first button
    } else {
        proStack.style.display = 'none';
        leisureStack.style.display = 'block';
        buttons[1].classList.add('active-fork'); // Highlights second button
    }
}

/* --- EMAIL FORM HANDLER --- */
// Note: Ensure your form in HTML has id="contact-form"
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop the form from refreshing the page

        // 1. Get values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // 2. Format the Email Body
        // Renamed variable to 'emailBody' to avoid conflict with top 'body' var
        const subject = "Portfolio Contact from " + name;
        const emailBody = "Name: " + name + "%0D%0A" +
                          "Email: " + email + "%0D%0A" +
                          "-------------------------%0D%0A" +
                          message;

        // 3. Force the browser to open the Email App
        window.location.href = "mailto:sebastiankahrdvirina@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + emailBody;
    });
}