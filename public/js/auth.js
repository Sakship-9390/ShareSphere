
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', async function(event) {
        event.preventDefault();

        const full_name = document.getElementById('full_name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;

        const message = document.getElementById('message');

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    full_name,
                    email,
                    phone,
                    password
                })
            });

            const data = await response.json();

            message.textContent = data.message;
            message.style.color = data.success ? 'green' : 'red';

            if (data.success) {
                window.location.href = 'dashboard.html';
            }

        } catch (error) {
            message.textContent = 'Unable to connect to server.';
            message.style.color = 'red';
        }
    });
}

// USER LOGIN

const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async function(event) {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const message = document.getElementById('message');

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            message.textContent = data.message;
            message.style.color = data.success ? 'green' : 'red';

           if (data.success) {
    window.location.href = 'dashboard.html';
}

        } catch (error) {
            message.textContent = 'Unable to connect to server.';
            message.style.color = 'red';
        }
    });
}

// If a session already exists, skip the sign-in screen.
if (loginForm || registerForm) {
    fetch('/api/auth/me').then(r => { if (r.ok) window.location.href = 'dashboard.html'; }).catch(() => {});
}
