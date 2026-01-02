const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

module.exports = mongoose.model('Company', companySchema);