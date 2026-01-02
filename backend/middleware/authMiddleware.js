const jwt = require('jsonwebtoken');
const SECRET = 'my_secret_key';


const auth = (role) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).send('Token not provided');

  try {
    const decoded = jwt.verify(token, SECRET);
    if (role && decoded.role !== role) return res.status(403).send('Access denied');
    req.user = decoded;
    next();
  } catch {
    res.status(401).send('Invalid token');
  }
};

module.exports = auth;