
const resourceForm = document.getElementById('resourceForm');
const message = document.getElementById('message');

resourceForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const resourceData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        category: document.getElementById('category').value,
        quantity: document.getElementById('quantity').value,
        location: document.getElementById('location').value
    };

    try {
        const response = await fetch('/api/resources/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(resourceData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            message.textContent = result.message;
            message.style.color = 'green';

            resourceForm.reset();
        } else {
            message.textContent = result.message || 'Unable to add resource.';
            message.style.color = 'red';
        }

    } catch (error) {
        console.error('Error:', error);
        message.textContent = 'Something went wrong. Please try again.';
        message.style.color = 'red';
    }
});
