const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // 1️⃣ Header से token लेना
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // 2️⃣ Token verify करना
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3️⃣ User निकालना (password के बिना)
      req.user = await User.findById(decoded.id).select('password');

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User नहीं मिला, token invalid है'
        });
      }

      next();

    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Token invalid या expire हो चुका है'
      });
    }
  }

  // 4️⃣ Token नहीं मिला
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied, token नहीं मिला'
    });
  }
};

// 🔐 Admin-only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }
};

module.exports = { protect, adminOnly };
