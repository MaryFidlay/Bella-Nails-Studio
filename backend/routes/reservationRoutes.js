const express = require('express');
const { createReservation, listReservations } = require('../controllers/reservationController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth('user'), createReservation);
router.get('/', auth(), listReservations);

module.exports = router;