import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';
import { login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload, uploadsDir } from '../middleware/uploadMiddleware.js';
import User from '../models/User.js';
import { User as UserSQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore, writeLocalStore } from '../config/localStore.js';

const router = express.Router();

const removeLocalUploadedAvatar = (avatarPath) => {
  if (!avatarPath || typeof avatarPath !== 'string' || !avatarPath.startsWith('/uploads/')) {
    return;
  }
  const filename = path.basename(avatarPath);
  const fullPath = path.join(uploadsDir, filename);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // ignore cleanup failure
    }
  }
};

const persistUserAvatar = async (userId, avatarUrl) => {
  if (isMySQLConnected()) {
    const existing = await UserSQL.findByPk(userId);
    const oldAvatar = existing?.avatar || '';
    await UserSQL.update({ avatar: avatarUrl }, { where: { id: userId } });
    if (oldAvatar && oldAvatar !== avatarUrl) removeLocalUploadedAvatar(oldAvatar);
    return;
  }
  if (mongoose.connection.readyState === 1) {
    const existing = await User.findById(userId);
    const oldAvatar = existing?.avatar || '';
    await User.findByIdAndUpdate(userId, { avatar: avatarUrl });
    if (oldAvatar && oldAvatar !== avatarUrl) removeLocalUploadedAvatar(oldAvatar);
    return;
  }
  const store = readLocalStore();
  const targetUser = store.users.find((u) => String(u.id) === String(userId));
  if (targetUser) {
    const oldAvatar = targetUser.avatar || '';
    targetUser.avatar = avatarUrl;
    writeLocalStore(store);
    if (oldAvatar && oldAvatar !== avatarUrl) removeLocalUploadedAvatar(oldAvatar);
  }
};

router.post('/login', login);
router.get('/me', protect, getMe);

// Update Profile Picture endpoint - authenticated user only
router.post(
  '/avatar',
  protect,
  (req, res, next) => {
    upload.single('avatar')(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || 'Invalid image file',
        });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      let avatarUrl = '';
      if (req.file) {
        avatarUrl = `/uploads/${req.file.filename}`;
      } else if (req.body && typeof req.body.avatar === 'string' && req.body.avatar.trim()) {
        avatarUrl = req.body.avatar.trim();
      }

      if (!avatarUrl) {
        return res.status(400).json({ success: false, message: 'Please select an image file from your device' });
      }

      await persistUserAvatar(req.user.id, avatarUrl);

      res.json({
        success: true,
        message: 'Profile picture saved permanently',
        avatar: avatarUrl,
      });
    } catch (error) {
      console.error('Avatar update error:', error);
      res.status(500).json({ success: false, message: 'Failed to upload profile picture' });
    }
  }
);

// Delete Profile Picture endpoint - authenticated user only
router.delete('/avatar', protect, async (req, res) => {
  try {
    await persistUserAvatar(req.user.id, '');
    res.json({
      success: true,
      message: 'Profile picture removed',
      avatar: '',
    });
  } catch (error) {
    console.error('Avatar delete error:', error);
    res.status(500).json({ success: false, message: 'Failed to remove profile picture' });
  }
});

export default router;
