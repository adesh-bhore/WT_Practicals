// Email validation function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Registration form validation
document.getElementById('registerForm').addEventListener('submit', function(e) {
    const email = document.getElementById('reg-email').value;
    const errorElement = document.getElementById('reg-email-error');
    
    if (!validateEmail(email)) {
        e.preventDefault();
        errorElement.textContent = 'Please enter a valid email address';
        document.getElementById('reg-email').style.borderColor = '#e75480';
    } else {
        errorElement.textContent = '';
        document.getElementById('reg-email').style.borderColor = '#000';
    }
});

// Login form validation
document.getElementById('loginForm').addEventListener('submit', function(e) {
    const email = document.getElementById('login-email').value;
    const errorElement = document.getElementById('login-email-error');
    
    if (!validateEmail(email)) {
        e.preventDefault();
        errorElement.textContent = 'Please enter a valid email address';
        document.getElementById('login-email').style.borderColor = '#e75480';
    } else {
        errorElement.textContent = '';
        document.getElementById('login-email').style.borderColor = '#000';
    }
});

// Real-time email validation for registration
document.getElementById('reg-email').addEventListener('blur', function() {
    const email = this.value;
    const errorElement = document.getElementById('reg-email-error');
    
    if (email && !validateEmail(email)) {
        errorElement.textContent = 'Invalid email format';
        this.style.borderColor = '#e75480';
    } else {
        errorElement.textContent = '';
        this.style.borderColor = '#000';
    }
});

// Real-time email validation for login
document.getElementById('login-email').addEventListener('blur', function() {
    const email = this.value;
    const errorElement = document.getElementById('login-email-error');
    
    if (email && !validateEmail(email)) {
        errorElement.textContent = 'Invalid email format';
        this.style.borderColor = '#e75480';
    } else {
        errorElement.textContent = '';
        this.style.borderColor = '#000';
    }
});

// Cookie management functions
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Check for existing session on page load
window.addEventListener('load', function() {
    const username = getCookie('username');
    const sessionId = getCookie('session_id');
    
    if (username && sessionId) {
        console.log('Active session found for user:', username);
        // You can redirect to dashboard or show logged-in state
    }
});
