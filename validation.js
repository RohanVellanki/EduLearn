// ===== TAB SWITCHING =====
function showTab(tabName) {
    // Hide all tab contents
    var tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(function(tab) {
        tab.classList.remove('active');
    });

    // Remove active class from all tab buttons
    var buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(function(btn) {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Set active button
    if (tabName === 'register') {
        document.getElementById('btn-register').classList.add('active');
    } else {
        document.getElementById('btn-login').classList.add('active');
    }
}

// ===== HELPER: Show error =====
function showError(fieldId, errorId, message) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    if (field && error) {
        error.textContent = message;
        error.style.display = 'block';
        field.style.borderColor = '#e94560';
    }
}

// ===== HELPER: Clear error =====
function clearError(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    if (field && error) {
        error.style.display = 'none';
        field.style.borderColor = '#ccc';
    }
}

// ===== REGISTRATION VALIDATION =====
function validateRegister(event) {
    event.preventDefault();

    var valid = true;

    var name = document.getElementById('reg-name').value.trim();
    var email = document.getElementById('reg-email').value.trim();
    var password = document.getElementById('reg-password').value;
    var confirm = document.getElementById('reg-confirm').value;

    // Clear previous errors
    clearError('reg-name', 'err-name');
    clearError('reg-email', 'err-email');
    clearError('reg-password', 'err-password');
    clearError('reg-confirm', 'err-confirm');

    // Validate Name
    if (name === '') {
        showError('reg-name', 'err-name', 'Name is required.');
        valid = false;
    }

    // Validate Email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        showError('reg-email', 'err-email', 'Email is required.');
        valid = false;
    } else if (!emailPattern.test(email)) {
        showError('reg-email', 'err-email', 'Enter a valid email address.');
        valid = false;
    }

    // Validate Password
    if (password === '') {
        showError('reg-password', 'err-password', 'Password is required.');
        valid = false;
    } else if (password.length < 8) {
        showError('reg-password', 'err-password', 'Password must be at least 8 characters.');
        valid = false;
    }

    // Validate Confirm Password
    if (confirm === '') {
        showError('reg-confirm', 'err-confirm', 'Please confirm your password.');
        valid = false;
    } else if (password !== confirm) {
        showError('reg-confirm', 'err-confirm', 'Passwords do not match.');
        valid = false;
    }

    if (valid) {
        document.getElementById('reg-success').style.display = 'block';
        document.getElementById('register-form').reset();
        setTimeout(function() {
            document.getElementById('reg-success').style.display = 'none';
        }, 3000);
    }

    return false;
}

// ===== LOGIN VALIDATION =====
function validateLogin(event) {
    event.preventDefault();

    var valid = true;

    var email = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value;

    // Clear previous errors
    clearError('login-email', 'err-login-email');
    clearError('login-password', 'err-login-password');

    // Validate Email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        showError('login-email', 'err-login-email', 'Email is required.');
        valid = false;
    } else if (!emailPattern.test(email)) {
        showError('login-email', 'err-login-email', 'Enter a valid email address.');
        valid = false;
    }

    // Validate Password
    if (password === '') {
        showError('login-password', 'err-login-password', 'Password is required.');
        valid = false;
    }

    if (valid) {
        document.getElementById('login-success').style.display = 'block';
        document.getElementById('login-form').reset();
        setTimeout(function() {
            document.getElementById('login-success').style.display = 'none';
        }, 3000);
    }

    return false;
}
