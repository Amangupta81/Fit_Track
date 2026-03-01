const jwt = require('jsonwebtoken');
const Users = require('../model/Users');

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.jwtToken;
    if (!token) {
      return res.status(401).json({ error: 'Not Authorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await Users.findById(decoded.id); // assign user object

    if (!req.user) {
      return res.status(401).json({ message: 'Invalid Token' });
    }

    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { protect };
