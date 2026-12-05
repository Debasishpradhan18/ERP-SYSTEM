import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { Op } from 'sequelize';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import { User as UserSQL, Student as StudentSQL, Faculty as FacultySQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore } from '../config/localStore.js';
import { normalizeRole, sanitizeUser } from '../utils/roleUtils.js';

const getJwtSecret = () =>
  process.env.JWT_SECRET || 'campus_erp_super_secret_jwt_key_2026_secure';

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role: normalizeRole(role) },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

const fetchUserProfile = async (userId, role) => {
  let studentProfile = null;
  let facultyProfile = null;

  if (isMySQLConnected()) {
    if (role === 'student') {
      studentProfile = await StudentSQL.findOne({ where: { userId } });
    } else if (role === 'teacher') {
      facultyProfile = await FacultySQL.findOne({ where: { userId } });
    }
  } else if (mongoose.connection.readyState === 1) {
    if (role === 'student') {
      studentProfile = await Student.findOne({ user: userId });
    } else if (role === 'teacher') {
      facultyProfile = await Faculty.findOne({ user: userId });
    }
  } else {
    const store = readLocalStore();
    if (role === 'student') {
      studentProfile = store.students.find((s) => String(s.userId) === String(userId)) || null;
    } else if (role === 'teacher') {
      facultyProfile = store.faculty.find((f) => String(f.userId) === String(userId)) || null;
    }
  }

  return { studentProfile, facultyProfile };
};

const buildUserResponse = (sanitizedUser, studentProfile, facultyProfile) => {
  const role = normalizeRole(sanitizedUser.role);
  return {
    id: sanitizedUser.id,
    name: sanitizedUser.name,
    email: sanitizedUser.email,
    role,
    avatar: sanitizedUser.avatar,
    phoneNumber: sanitizedUser.phoneNumber || '',
    rollNumber: studentProfile?.rollNumber || undefined,
    admissionNumber: studentProfile?.registrationNumber || undefined,
    batch:
      studentProfile?.batch ||
      (role === 'admin'
        ? 'School Management'
        : role === 'teacher'
          ? facultyProfile?.department || 'Teaching Faculty'
          : undefined),
    department:
      studentProfile?.department ||
      facultyProfile?.department ||
      (role === 'admin' ? 'School Administration' : undefined),
    designation: facultyProfile?.designation || undefined,
    profile: studentProfile || facultyProfile || null,
  };
};

// @desc    Authenticate user by Roll Number, Admission Number, or Email & Password
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    // Explicitly ignore any role sent by the client; role is strictly verified from the database.
    const { identifier, email, username, password } = req.body;
    const loginIdentifier = (identifier || email || username || '').trim();

    if (!loginIdentifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide Roll Number / Admission Number / Email and Password',
      });
    }

    let user = null;

    if (isMySQLConnected()) {
      user = await UserSQL.findOne({ where: { email: loginIdentifier.toLowerCase() } });
      if (!user) {
        user = await UserSQL.findOne({ where: { email: loginIdentifier } });
      }
      if (!user) {
        const studentRecord = await StudentSQL.findOne({
          where: {
            [Op.or]: [
              { rollNumber: loginIdentifier },
              { registrationNumber: loginIdentifier },
            ],
          },
        });
        if (studentRecord) {
          user = await UserSQL.findByPk(studentRecord.userId);
        }
      }
    } else if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email: loginIdentifier.toLowerCase() }).select('+password');
      if (!user) {
        const studentRecord = await Student.findOne({
          $or: [
            { rollNumber: loginIdentifier },
            { registrationNumber: loginIdentifier },
          ],
        });
        if (studentRecord) {
          user = await User.findById(studentRecord.user).select('+password');
        }
      }
    } else {
      const store = readLocalStore();
      const lowerId = loginIdentifier.toLowerCase();
      user = store.users.find((u) => u.email.toLowerCase() === lowerId) || null;
      if (!user) {
        const studentRecord = store.students.find(
          (s) =>
            String(s.rollNumber).toLowerCase() === lowerId ||
            String(s.registrationNumber).toLowerCase() === lowerId
        );
        if (studentRecord) {
          user = store.users.find((u) => String(u.id) === String(studentRecord.userId)) || null;
        }
      }
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    if (user.isActive === false) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated. Contact administrator.',
      });
    }

    let isMatch = false;
    if (typeof user.matchPassword === 'function') {
      isMatch = await user.matchPassword(password);
    } else {
      isMatch = await bcrypt.compare(password, user.password);
    }

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const sanitized = sanitizeUser(user);
    const token = generateToken(sanitized.id, sanitized.role);
    const { studentProfile, facultyProfile } = await fetchUserProfile(sanitized.id, sanitized.role);

    res.json({
      success: true,
      token,
      user: buildUserResponse(sanitized, studentProfile, facultyProfile),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
    });
  }
};

// @desc    Get current verified user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const sanitized = sanitizeUser(req.user);
    const { studentProfile, facultyProfile } = await fetchUserProfile(sanitized.id, sanitized.role);
    res.json({
      success: true,
      user: buildUserResponse(sanitized, studentProfile, facultyProfile),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error retrieving current user',
    });
  }
};
