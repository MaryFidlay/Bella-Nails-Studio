const Reservation = require('../models/reservation');

const createReservation = async (req, res) => {
  const { companyId, date } = req.body;
  const reservation = await Reservation.create({ userId: req.user.id, companyId, date });
  res.json(reservation);
};

const listReservations = async (req, res) => {
  const reservations = await Reservation.find().populate('userId').populate('companyId');
  res.json(reservations);
};

module.exports = { createReservation, listReservations };