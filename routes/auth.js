
const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');

const router = express.Router();

// USER REGISTRATION
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, phone, password } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters.'
            });
        }

        const password_hash = await bcrypt.hash(password, 12);

        db.query(
            `INSERT INTO users
            (full_name, email, phone, password_hash)
            VALUES (?, ?, ?, ?)`,
            [
                full_name.trim(),
                email.trim().toLowerCase(),
                phone || null,
                password_hash
            ],
            (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            success: false,
                            message: 'This email is already registered.'
                        });
                    }

                    console.error(err);

                    return res.status(500).json({
                        success: false,
                        message: 'Registration failed.'
                    });
                }

                req.session.user = {
                    user_id: result.insertId,
                    full_name: full_name.trim(),
                    email: email.trim().toLowerCase(),
                    is_admin: false
                };

                res.status(201).json({
                    success: true,
                    message: 'Registration successful!',
                    user: req.session.user
                });
            }
        );

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Something went wrong.'
        });
    }
});


// USER LOGIN
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required.'
        });
    }

    db.query(
        `SELECT user_id, full_name, email, password_hash, account_status, is_admin
         FROM users WHERE email = ?`,
        [email.trim().toLowerCase()],
        async (err, results) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: 'Login failed.'
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password.'
                });
            }

            const user = results[0];

            if (user.account_status !== 'active') {
                return res.status(403).json({
                    success: false,
                    message: 'This account is not active.'
                });
            }

            const match = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!match) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password.'
                });
            }

            req.session.regenerate((sessionError) => {
                if (sessionError) {
                    return res.status(500).json({
                        success: false,
                        message: 'Could not start your session.'
                    });
                }

                req.session.user = {
                    user_id: user.user_id,
                    full_name: user.full_name,
                    email: user.email,
                    is_admin: !!user.is_admin
                };

                res.json({
                    success: true,
                    message: 'Login successful!',
                    user: req.session.user
                });
            });
        }
    );
});


// CHECK CURRENT LOGGED-IN USER
router.get('/me', (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please login first.'
        });
    }

    res.json({
        success: true,
        user: req.session.user
    });
});


// USER LOGOUT
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Logout failed.'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            success: true,
            message: 'Logged out successfully.'
        });
    });
});

module.exports = router;
