import express from 'express';
import mongoose from 'mongoose';
import { login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import User from '../models/User.js';
import { User as UserSQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore, writeLocalStore } from '../config/localStore.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', protect, getMe);

// Update Profile Picture endpoint - authenticated user only
router.post('/avatar', protect, (req, res, next) => {
  upload.single('avatar')(req, res, (err) => {
    if (err) {
      console.warn('Multer upload note:', err.message);
    }
    next();
  });
}, async (req, res) => {
  try {
    let avatarUrl = '';
    if (req.file) {
      avatarUrl = `/uploads/${req.file.filename}`;
    } else if (req.body && req.body.avatar) {
      avatarUrl = req.body.avatar;
    }

    if (!avatarUrl) {
      return res.status(400).json({ success: false, message: 'Please select an image file or provide an avatar' });
    }

    const userId = req.user.id;

    if (isMySQLConnected()) {
      await UserSQL.update({ avatar: avatarUrl }, { where: { id: userId } });
    } else if (mongoose.connection.readyState === 1) {
      await User.findByIdAndUpdate(userId, { avatar: avatarUrl });
    } else {
      const store = readLocalStore();
      const targetUser = store.users.find((u) => String(u.id) === String(userId));
      if (targetUser) {
        targetUser.avatar = avatarUrl;
        writeLocalStore(store);
      }
    }

    res.json({
      success: true,
      message: 'Profile picture updated successfully',
      avatar: avatarUrl,
    });
  } catch (error) {
    console.error('Avatar update error:', error);
    res.status(500).json({ success: false, message: 'Failed to upload profile picture' });
  }
});

export default router;
