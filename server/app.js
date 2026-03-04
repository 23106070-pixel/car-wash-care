const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(compression());
app.use(cors());
app.use(express.json());

// Serve client static files with caching for assets but no-cache for HTML
const clientDir = path.join(__dirname, '..', 'client');
app.use(express.static(clientDir, {
	maxAge: '7d',
	setHeaders: (res, filePath) => {
		if (filePath.endsWith('.html')) {
			res.setHeader('Cache-Control', 'no-cache');
		}
	}
}));

app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);

module.exports = app;