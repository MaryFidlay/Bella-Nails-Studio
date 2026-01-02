const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  date: Date,
  status: { type: String, default: 'pending' },
});

module.exports = mongoose.model('Reservation', reservationSchema);