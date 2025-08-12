document.addEventListener('DOMContentLoaded', function () {

    const loginForm = document.querySelector('.account-column:first-child form');
    const registerForm = document.querySelector('.account-column:last-child form');
    const loginButton = document.querySelector('.account-column:first-child .btn');
    const registerButton = document.querySelector('.account-column:last-child .btn');

    function showMessage(message, type = 'success') {
        const existingMessage = document.querySelector('.auth-message');
        if (existingMessage) existingMessage.remove();

        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.style.cssText = `
            padding: 15px;
            margin: 20px 0;
            border-radius: 5px;
            text-align: center;
            font-weight: bold;
            ${type === 'success'
                ? 'background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb;'
                : 'background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;'}
        `;
        messageDiv.textContent = message;

        const accountWrapper = document.querySelector('.account-wrapper');
        accountWrapper.insertBefore(messageDiv, accountWrapper.firstChild);

        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }

    function validateLoginForm() {
        const username = loginForm.querySelector('input[type="text"]').value.trim();
        const password = loginForm.querySelector('input[type="password"]').value.trim();

        if (!username) {
            showMessage('Please enter your username or email address', 'error');
            return false;
        }
        if (!password) {
            showMessage('Please enter your password', 'error');
            return false;
        }
        return true;
    }

    function validateRegisterForm() {
        const username = registerForm.querySelector('input[type="text"]').value.trim();
        const email = registerForm.querySelector('input[type="email"]').value.trim();
        const password = registerForm.querySelector('input[type="password"]').value.trim();

        if (!username) {
            showMessage('Please enter a username', 'error');
            return false;
        }
        if (!email) {
            showMessage('Please enter your email address', 'error');
            return false;
        }
        if (!password) {
            showMessage('Please enter a password', 'error');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error');
            return false;
        }

        if (password.length < 6) {
            showMessage('Password must be at least 6 characters long', 'error');
            return false;
        }

        return true;
    }

    if (loginForm && loginButton) {
        loginButton.addEventListener('click', function (e) {
            e.preventDefault();

            if (validateLoginForm()) {
                const username = loginForm.querySelector('input[type="text"]').value.trim();

                showMessage('Please wait...', 'info');

                setTimeout(() => {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('currentUser', username);

                    // Optionally show a quick message
                    // showMessage(`Welcome back!`, 'success');

                    loginForm.reset();

                    // ✅ Redirect to home page
                    window.location.href = 'index.html';

                }, 1000);
            }
        });
    }

    if (registerForm && registerButton) {
        registerButton.addEventListener('click', function (e) {
            e.preventDefault();

            if (validateRegisterForm()) {
                const username = registerForm.querySelector('input[type="text"]').value.trim();
                const email = registerForm.querySelector('input[type="email"]').value.trim();

                showMessage('Creating your account...', 'info');

                setTimeout(() => {
                    const userData = {
                        username,
                        email,
                        registrationDate: new Date().toISOString()
                    };

                    localStorage.setItem('userData', JSON.stringify(userData));
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('currentUser', username);

                    registerForm.reset();

                    // ✅ Show success message (stay on register page)
                    showMessage(`You are registered successfully`, 'success');

                }, 1500);
            }
        });
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');

    if (isLoggedIn === 'true' && currentUser) {
        showMessage(`Welcome back, ${currentUser}! You are already logged in.`, 'success');
    }

    const rememberCheckbox = document.querySelector('input[type="checkbox"]');
    if (rememberCheckbox) {
        rememberCheckbox.addEventListener('change', function () {
            if (this.checked) {
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('rememberMe');
            }
        });
    }

    const forgotPasswordLink = document.querySelector('.form-link');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function (e) {
            e.preventDefault();
            showMessage('Password reset instructions have been sent to your email address.', 'success');
        });
    }
});

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userData');
    localStorage.removeItem('rememberMe');

    const messageDiv = document.createElement('div');
    messageDiv.className = 'auth-message success';
    messageDiv.style.cssText = `
        padding: 15px;
        margin: 20px 0;
        border-radius: 5px;
        text-align: center;
        font-weight: bold;
        background-color: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
    `;
    messageDiv.textContent = 'You have been logged out successfully.';

    const accountWrapper = document.querySelector('.account-wrapper');
    if (accountWrapper) {
        accountWrapper.insertBefore(messageDiv, accountWrapper.firstChild);
    }
}

function getCurrentUser() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');
    return isLoggedIn === 'true' && currentUser ? currentUser : null;
}

window.authFunctions = {
    logout,
    getCurrentUser
};
