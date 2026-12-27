
const express = require('express');
const db = require('../db');

const router = express.Router();

// CHECK WHETHER USER IS LOGGED IN
function checkLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please login first.'
        });
    }

    next();
}

// ========================================
// ADD A NEW RESOURCE
// ========================================

router.post('/add', checkLogin, (req, res) => {

    const {
        title,
        description,
        category,
        quantity,
        location
    } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Resource title is required.'
        });
    }

    const resourceQuantity = Number(quantity);

    if (!Number.isInteger(resourceQuantity) || resourceQuantity < 1) {
        return res.status(400).json({
            success: false,
            message: 'Quantity must be a positive whole number.'
        });
    }

    const sql = `
        INSERT INTO resources
        (title, description, category, quantity,
         provider_user_id, location)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
        title.trim(),
        description || null,
        category || null,
        resourceQuantity,
        req.session.user.user_id,
        location || null
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Unable to add resource.'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Resource added successfully!',
            resource_id: result.insertId
        });

    });
});


// ========================================
// VIEW ALL AVAILABLE RESOURCES
// ========================================

router.get('/all', checkLogin, (req, res) => {

    const sql = `
        SELECT
            r.resource_id,
            r.provider_user_id,
            r.title,
            r.description,
            r.category,
            r.quantity,
            r.location,
            r.availability_status,
            r.created_at,
            u.full_name AS provider_name
        FROM resources r
        LEFT JOIN users u
            ON r.provider_user_id = u.user_id
        WHERE r.availability_status = 'available'
        ORDER BY r.created_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Unable to retrieve resources.'
            });
        }

        res.json({
            success: true,
            resources: results
        });

    });
});


// ========================================
// VIEW MY OWN RESOURCES
// ========================================

router.get('/my-resources', checkLogin, (req, res) => {

    const sql = `
        SELECT *
        FROM resources
        WHERE provider_user_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [req.session.user.user_id], (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Unable to retrieve your resources.'
            });
        }

        res.json({
            success: true,
            resources: results
        });

    });
});

module.exports = router;
