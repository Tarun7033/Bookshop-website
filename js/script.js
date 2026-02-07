// 1) Theme Switcher
function applyTheme(theme) {
    const body = document.body;

    // Remove both first
    body.classList.remove('light-theme', 'dark-theme');

    // Add selected theme
    body.classList.add(theme + '-theme');

    // Save it
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const body = document.body;

    // If currently dark -> switch to light, else switch to dark
    if (body.classList.contains('dark-theme')) {
        applyTheme('light');
    } else {
        applyTheme('dark');
    }
}

// Load saved theme when page loads
document.addEventListener('DOMContentLoaded', function () {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
});


// 2) Form Validation - Sign In
function validateSignIn() {
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const message = document.getElementById('message');

    if (!email.value || !email.value.includes('@')) {
        email.classList.add('is-invalid');
        return false;
    } else {
        email.classList.remove('is-invalid');
    }

    if (!password.value || password.value.length < 6) {
        password.classList.add('is-invalid');
        return false;
    } else {
        password.classList.remove('is-invalid');
    }

    if (message) {
        message.innerHTML = '<div class="alert alert-success">Login successful!</div>';
    }

    return false; 
}


// 3) Form Validation - Contact
function validateContact() {
    const name = document.getElementById('name');
    const email = document.getElementById('contactEmail');
    const reason = document.getElementById('reason');
    const msg = document.getElementById('message'); 
    const contactMessage = document.getElementById('contactMessage');

    let isValid = true;

    if (!name.value.trim()) {
        name.classList.add('is-invalid');
        isValid = false;
    } else {
        name.classList.remove('is-invalid');
    }

    if (!email.value || !email.value.includes('@')) {
        email.classList.add('is-invalid');
        isValid = false;
    } else {
        email.classList.remove('is-invalid');
    }

    if (!reason.value) {
        reason.classList.add('is-invalid');
        isValid = false;
    } else {
        reason.classList.remove('is-invalid');
    }

    if (!msg.value.trim()) {
        msg.classList.add('is-invalid');
        isValid = false;
    } else {
        msg.classList.remove('is-invalid');
    }

    if (isValid) {
        if (contactMessage) {
            contactMessage.innerHTML =
                '<div class="alert alert-success">Thank you! Your message has been sent.</div>';
        }

        setTimeout(() => {
            document.getElementById('contactForm').reset();
            if (contactMessage) contactMessage.innerHTML = '';
        }, 2000);
    }

    return false;
}


// 4) Simple Search Filter (Categories page)
function filterBooks() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const title = card.querySelector('h5')?.textContent.toLowerCase() || '';

       if (title.includes(searchTerm)) {

            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
