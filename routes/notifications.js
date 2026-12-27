
const express = require('express');
const db = require('../db');

const router = express.Router();

function checkLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please login first.'
        });
    }

    next();
}

// VIEW MY NOTIFICATIONS
router.get('/all', checkLogin, (req, res) => {
    const sql = `
        SELECT
            notification_id,
            message,
            notification_type,
            is_read,
            created_at
        FROM notifications
        WHERE recipient_user_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [req.session.user.user_id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Unable to load notifications.'
            });
        }

        res.json({
            success: true,
            notifications: results
        });
    });
});

// MARK A NOTIFICATION AS READ
router.patch('/:notificationId/read', checkLogin, (req, res) => {
    const notificationId = Number(req.params.notificationId);

    if (!Number.isInteger(notificationId) || notificationId < 1) {
        return res.status(400).json({
            success: false,
            message: 'Invalid notification ID.'
        });
    }

    const sql = `
        UPDATE notifications
        SET is_read = TRUE
        WHERE notification_id = ?
        AND recipient_user_id = ?
    `;

    db.query(
        sql,
        [notificationId, req.session.user.user_id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: 'Unable to update notification.'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Notification not found.'
                });
            }

            res.json({
                success: true,
                message: 'Notification marked as read.'
            });
        }
    );
});

module.exports = router;
