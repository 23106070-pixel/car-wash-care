const router = require('express').Router();
const controller = require('../controllers/adminController');

router.get('/bookings', controller.getAllBookings);
router.post('/assign', controller.assignStaff);
router.post('/status', controller.updateStatus);

module.exports = router;
