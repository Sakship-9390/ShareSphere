
// CHECK IF USER IS LOGGED IN

async function loadDashboard() {

    const userDetails = document.getElementById('userDetails');

    try {
        const response = await fetch('/api/auth/me');

        const data = await response.json();

        if (!response.ok || !data.success) {
            window.location.href = 'login.html';
            return;
        }

        userDetails.innerHTML = `
            <h3>Hello, ${escapeHTML(data.user.full_name)}!</h3>
            <p><strong>Email:</strong> ${escapeHTML(data.user.email)}</p>
            <p>You are successfully logged in to ShareSphere.</p>
        `;

    } catch (error) {
        userDetails.textContent = 'Unable to load your account details.';
    }
}

// Escape user-provided text before displaying it as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[character];
    });
}

// LOGOUT

const logoutButton = document.getElementById('logoutButton');

logoutButton.addEventListener('click', async function() {

    try {
        const response = await fetch('/api/auth/logout', {
            method: 'POST'
        });

        const data = await response.json();

        if (data.success) {
            window.location.href = 'login.html';
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert('Unable to logout. Please try again.');
    }
});

loadDashboard();
