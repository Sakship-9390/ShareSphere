
const express = require('express');
const db = require('../db');

const router = express.Router();

// CHECK LOGIN
function checkLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please login first.'
        });
    }

    next();
}

// SEND A RESOURCE REQUEST
router.post('/add', checkLogin, (req, res) => {
    const { resource_id, title, description, quantity_needed } = req.body;

    const resourceId = Number(resource_id);
    const quantity = Number(quantity_needed);

    if (!Number.isInteger(resourceId) || resourceId < 1) {
        return res.status(400).json({
            success: false,
            message: 'Invalid resource.'
        });
    }

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Request title is required.'
        });
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
            success: false,
            message: 'Quantity must be a positive whole number.'
        });
    }

    const checkSql = `
        SELECT resource_id, provider_user_id, quantity
        FROM resources
        WHERE resource_id = ?
        AND availability_status = 'available'
    `;

    db.query(checkSql, [resourceId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Database error.'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Resource is not available.'
            });
        }

        if (Number(results[0].provider_user_id) === Number(req.session.user.user_id)) {
            return res.status(400).json({
                success: false,
                message: 'You cannot request your own resource.'
            });
        }

        if (quantity > Number(results[0].quantity)) {
            return res.status(400).json({
                success: false,
                message: 'Requested quantity exceeds the available quantity.'
            });
        }

        const insertSql = `
            INSERT INTO resource_requests
            (requester_user_id, resource_id, title,
             description, quantity_needed)
            VALUES (?, ?, ?, ?, ?)
        `;

        const values = [
            req.session.user.user_id,
            resourceId,
            title.trim(),
            description || null,
            quantity
        ];

        db.query(insertSql, values, (insertErr, result) => {
            if (insertErr) {
                console.error(insertErr);
                return res.status(500).json({
                    success: false,
                    message: 'Unable to submit request.'
                });
            }

            
db.query(
    `INSERT INTO notifications
    (recipient_user_id, message, notification_type)
    VALUES (?, ?, ?)`,
    [
        results[0].provider_user_id,
        req.session.user.full_name + ' requested your resource: ' + title,
        'resource_request'
    ],
    (notificationErr) => {
        if (notificationErr) {
            console.error('Notification error:', notificationErr);
        }

        res.status(201).json({
            success: true,
            message: 'Resource request submitted successfully!',
            request_id: result.insertId
        });
    }
);

        });
    });
});


// VIEW REQUESTS RECEIVED BY THE LOGGED-IN PROVIDER
router.get('/received', checkLogin, (req, res) => {
    const sql = `
        SELECT
            rr.request_id,
            rr.title AS request_title,
            rr.description,
            rr.quantity_needed,
            rr.request_status,
            rr.created_at,
            r.title AS resource_title,
            u.full_name AS requester_name
        FROM resource_requests rr
        INNER JOIN resources r
            ON rr.resource_id = r.resource_id
        INNER JOIN users u
            ON rr.requester_user_id = u.user_id
        WHERE r.provider_user_id = ?
        ORDER BY rr.created_at DESC
    `;

    db.query(sql, [req.session.user.user_id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Unable to retrieve received requests.'
            });
        }

        res.json({
            success: true,
            requests: results
        });
    });
});


// APPROVE OR REJECT A RECEIVED REQUEST
router.patch('/:requestId/status', checkLogin, (req, res) => {
    const requestId = Number(req.params.requestId);
    const { status } = req.body;

    if (!Number.isInteger(requestId) || requestId < 1) {
        return res.status(400).json({
            success: false,
            message: 'Invalid request ID.'
        });
    }

    if (!['approved', 'rejected'].includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Status must be approved or rejected.'
        });
    }

    const sql = `
        UPDATE resource_requests rr
        INNER JOIN resources r
            ON rr.resource_id = r.resource_id
        SET rr.request_status = ?
        WHERE rr.request_id = ?
          AND r.provider_user_id = ?
          AND rr.request_status = 'pending'
    `;

    db.query(
        sql,
        [status, requestId, req.session.user.user_id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: 'Unable to update request.'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Request not found, not yours, or already processed.'
                });
            }

            
const notificationMessage =
    'Your resource request has been ' + status + '.';

const notificationSql = `
    INSERT INTO notifications
    (recipient_user_id, message, notification_type)
    SELECT requester_user_id, ?, ?
    FROM resource_requests
    WHERE request_id = ?
`;

db.query(
    notificationSql,
    [notificationMessage, 'request_update', requestId],
    (notificationErr) => {
        if (notificationErr) {
            console.error('Notification error:', notificationErr);
        }

        res.json({
            success: true,
            message: 'Request ' + status + ' successfully!',
            status: status
        });
    }
);

        }
    );
});



// VIEW RESOURCE REQUESTS SUBMITTED BY THE CURRENT USER
router.get('/my-requests', checkLogin, (req, res) => {
    const sql = `SELECT rr.request_id, rr.title AS request_title, rr.description,
        rr.quantity_needed, rr.request_status, rr.created_at,
        r.title AS resource_title, u.full_name AS provider_name
        FROM resource_requests rr
        LEFT JOIN resources r ON rr.resource_id = r.resource_id
        LEFT JOIN users u ON r.provider_user_id = u.user_id
        WHERE rr.requester_user_id = ? ORDER BY rr.created_at DESC`;
    db.query(sql, [req.session.user.user_id], (err, results) => {
        if (err) { console.error(err); return res.status(500).json({success:false,message:'Unable to retrieve your requests.'}); }
        res.json({success:true, requests:results});
    });
});

module.exports = router;
