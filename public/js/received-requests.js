
const requestList = document.getElementById('requestList');
const message = document.getElementById('message');

async function loadReceivedRequests() {
    try {
        const response = await fetch('/api/resource-requests/received');
        const result = await response.json();

        if (!response.ok) {
            requestList.textContent = result.message || 'Unable to load requests.';
            return;
        }

        if (result.requests.length === 0) {
            requestList.innerHTML = '<p>No requests received yet.</p>';
            return;
        }

        requestList.innerHTML = '';

        result.requests.forEach(request => {
            const card = document.createElement('div');
            card.className = 'resource-card';

            const heading = document.createElement('h3');
            heading.textContent = request.resource_title;

            const requester = document.createElement('p');
            requester.textContent = 'Requested by: ' + request.requester_name;

            const quantity = document.createElement('p');
            quantity.textContent = 'Quantity needed: ' + request.quantity_needed;

            const status = document.createElement('p');
            status.textContent = 'Status: ' + request.request_status;

            const date = document.createElement('p');
            date.textContent = 'Request date: ' +
                new Date(request.created_at).toLocaleString();

            card.append(heading, requester, quantity, status, date);

            if (request.request_status === 'pending') {
                const approveButton = document.createElement('button');
                approveButton.textContent = 'Approve';

                approveButton.addEventListener('click', () => {
                    updateRequestStatus(request.request_id, 'approved');
                });

                const rejectButton = document.createElement('button');
                rejectButton.textContent = 'Reject';

                rejectButton.addEventListener('click', () => {
                    updateRequestStatus(request.request_id, 'rejected');
                });

                card.append(approveButton, rejectButton);
            }

            requestList.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        message.textContent = 'Something went wrong while loading requests.';
        message.style.color = 'red';
    }
}

async function updateRequestStatus(requestId, status) {
    try {
        const response = await fetch(
            `/api/resource-requests/${requestId}/status`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status })
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {
            message.textContent = result.message;
            message.style.color = 'green';

            loadReceivedRequests();
        } else {
            message.textContent = result.message || 'Unable to update request.';
            message.style.color = 'red';
        }

    } catch (error) {
        console.error(error);
        message.textContent = 'Something went wrong.';
        message.style.color = 'red';
    }
}

loadReceivedRequests();
