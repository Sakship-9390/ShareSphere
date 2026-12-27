
const express = require('express');
const path = require('path');
const session = require('express-session');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const db = require('./db');

const authRoutes = require('./routes/auth');
const resourceRoutes = require('./routes/resources');
const resourceRequestRoutes = require('./routes/resourceRequests');
const notificationRoutes = require('./routes/notifications');
const communityRoutes = require('./routes/community');

const app = express();

app.disable('x-powered-by');

// Important for Railway HTTPS and secure session cookies
app.set('trust proxy', 1);

// Middleware
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'change-this-local-development-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Home page
app.get('/', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard.html');
    }

    res.redirect('/login.html');
});

// Backend and database test
app.get('/api/test', async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT 1 AS result');

        res.json({
            success: true,
            message: 'ShareSphere backend and database are working!',
            databaseResult: rows[0].result
        });
    } catch (error) {
        console.error('Database test error:', error);

        res.status(500).json({
            success: false,
            message: 'Database test failed.'
        });
    }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/resource-requests', resourceRequestRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/community', communityRoutes);

// Error handling
app.use((err, req, res, next) => {
    console.error('Server error:', err);

    res.status(500).json({
        success: false,
        message: 'Unexpected server error.'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('==========================================');
    console.log('       ShareSphere is running!');
    console.log(`       Port: ${PORT}`);
    console.log('==========================================');
});
