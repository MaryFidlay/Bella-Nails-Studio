const User = require('../models/User');
const Company = require('../models/Company');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const SECRET = 'my_secret_key';

// Helper: generate JWT token
const generateToken = (id, role) => jwt.sign({ id, role }, SECRET, { expiresIn: '1d' });

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });
  res.json({ token: generateToken(user._id, 'user') });
};

const registerCompany = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const company = await company.create({ name, email, password: hash });
  res.json({ token: generateToken(company._id, 'company') });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).send('User not found');
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).send('Invalid password');
  res.json({ token: generateToken(user._id, 'user') });
};

const loginCompany = async (req, res) => {
  const { email, password } = req.body;
  const company = await company.findOne({ email });
  if (!company) return res.status(400).send('Company not found');
  const match = await bcrypt.compare(password, company.password);
  if (!match) return res.status(400).send('Invalid password');
  res.json({ token: generateToken(company._id, 'company') });
};

module.exports = { registerUser, registerCompany, loginUser, loginCompany };