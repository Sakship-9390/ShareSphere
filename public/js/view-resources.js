
const resourceList = document.getElementById('resourceList');
const message = document.getElementById('message');

async function loadResources() {
    try {
        const response = await fetch('/api/resources/all');
        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message || 'Unable to load resources.';
            message.style.color = 'red';
            resourceList.innerHTML = '';
            return;
        }

        if (result.resources.length === 0) {
            resourceList.innerHTML = '<p>No resources are available yet.</p>';
            return;
        }

        resourceList.innerHTML = '';

        result.resources.forEach(resource => {
            const card = document.createElement('div');
            card.className = 'resource-card';

            const title = document.createElement('h3');
            title.textContent = resource.title;

            const description = document.createElement('p');
            description.textContent = resource.description || 'No description provided.';

            const category = document.createElement('p');
            category.textContent = 'Category: ' + (resource.category || 'Not specified');

            const quantity = document.createElement('p');
            quantity.textContent = 'Quantity: ' + resource.quantity;

            const location = document.createElement('p');
            location.textContent = 'Location: ' + (resource.location || 'Not specified');

            const provider = document.createElement('p');
            provider.textContent = 'Shared by: ' + (resource.provider_name || 'Unknown');
            

const requestButton = document.createElement('button');
requestButton.textContent = 'Request Resource';

requestButton.addEventListener('click', async function () {
    const requestedQuantity = prompt(
        'Enter the quantity you need:',
        '1'
    );

    if (requestedQuantity === null) {
        return;
    }

    const quantity = Number(requestedQuantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert('Please enter a valid positive whole number.');
        return;
    }

    if (quantity > Number(resource.quantity)) {
        alert('Requested quantity cannot exceed the available quantity.');
        return;
    }

    try {
        const response = await fetch('/api/resource-requests/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                resource_id: resource.resource_id,
                title: resource.title,
                description: 'Request for ' + resource.title,
                quantity_needed: quantity
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            alert(result.message);
        } else {
            alert(result.message || 'Unable to submit request.');
        }

    } catch (error) {
        console.error(error);
        alert('Something went wrong while submitting the request.');
    }
});

card.append(
    title,
    description,
    category,
    quantity,
    location,
    provider,
    requestButton
);

resourceList.appendChild(card);

           
        });

    } catch (error) {
        console.error(error);
        message.textContent = 'Something went wrong while loading resources.';
        message.style.color = 'red';
    }
}

loadResources();
