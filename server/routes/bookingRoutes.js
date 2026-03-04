const router = require('express').Router();
const controller = require('../controllers/bookingController');

router.get('/packages', controller.getPackages);
router.post('/create', controller.createBooking);
router.get('/user/:id', controller.getUserBookings);

module.exports = router;