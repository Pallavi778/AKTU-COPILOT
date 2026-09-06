const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { getStatus } = require('../config/db');
const mockDb = require('../config/mockDb');

const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];
      // First, split "Bearer JWT" into two parts;
      //  then take the second part ([1]), which is the actual JWT.
      // The general format is:
      // Authorization: <scheme> <credentials>
      // For example:
     // Authorization: Bearer <JWT>,Here, Bearer is the authentication scheme and jwt has the credentials/token
     // which we need to verify the user 

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'aktu_copilot_super_secret_key');

      if (getStatus()) {
        // Find user in MongoDB
        req.user = await User.findById(decoded.id).select('-password');
        // when we do this findbyid we get all the details of user but we don't want our password to 
        // be shown so we do select(-password)
      } else {
        // Find user in-memory
        const found = mockDb.users.find(u => u._id === decoded.id);
        if (found) {
          // Remove password field
          const { password, ...userWithoutPassword } = found;
          req.user = { _id: found._id, ...userWithoutPassword };
        }
      }

      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
