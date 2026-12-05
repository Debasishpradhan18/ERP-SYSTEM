import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { User as UserSQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore } from '../config/localStore.js';
import { normalizeRole, sanitizeUser } from '../utils/roleUtils.js';

const getJwtSecret = () =>
  process.env.JWT_SECRET || 'campus_erp_super_secret_jwt_key_2026_secure';

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token provided',
    });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token provided',
    });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (!decoded || !decoded.id || !decoded.role) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, invalid token payload',
      });
    }

    let user = null;

    if (isMySQLConnected()) {
      user = await UserSQL.findByPk(decoded.id, {
        attributes: { exclude: ['password'] },
      });
    } else if (mongoose.connection.readyState === 1) {
      user = await User.findById(decoded.id).select('-password');
    } else {
      const store = readLocalStore();
      user = store.users.find((u) => String(u.id) === String(decoded.id)) || null;
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found for this token',
      });
    }

    if (user.isActive === false) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated. Contact administrator.',
      });
    }

    const sanitized = sanitizeUser(user);
    if (sanitized.role !== normalizeRole(decoded.role)) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token role mismatch',
      });
    }

    req.user = sanitized;
    next();
  } catch (error) {
    console.error('Token verification error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Not authorized, token failed',
    });
  }
};

export const authorize = (...roles) => {
  const allowedRoles = roles.map((r) => normalizeRole(r));
  return (req, res, next) => {
    const userRole = req.user ? normalizeRole(req.user.role) : null;
    if (!req.user || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: `Role '${userRole || 'guest'}' is not authorized to access this route`,
      });
    }
    next();
  };
};
