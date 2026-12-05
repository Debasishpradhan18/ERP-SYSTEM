import mongoose from 'mongoose';
import Notice from '../models/Notice.js';
import { Notice as NoticeSQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore, writeLocalStore } from '../config/localStore.js';

// @desc    Get all notices
// @route   GET /api/notices
// @access  Private (Authenticated users)
export const getNotices = async (req, res) => {
  try {
    let notices = [];
    if (isMySQLConnected()) {
      notices = await NoticeSQL.findAll({ order: [['createdAt', 'DESC']] });
    } else if (mongoose.connection.readyState === 1) {
      notices = await Notice.find().sort({ createdAt: -1 });
    } else {
      const store = readLocalStore();
      notices = store.notices;
    }
    res.json({ success: true, count: notices.length, notices });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving notices' });
  }
};

// @desc    Create a notice
// @route   POST /api/notices
// @access  Private (Admin)
export const createNotice = async (req, res) => {
  try {
    const { title, category, content, isImportant } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    if (isMySQLConnected()) {
      const notice = await NoticeSQL.create({
        title,
        category: category || 'Academic',
        content,
        isImportant: Boolean(isImportant),
        postedBy: req.user.name,
      });
      return res.status(201).json({ success: true, message: 'Notice posted', notice });
    }

    if (mongoose.connection.readyState === 1) {
      const notice = await Notice.create({
        title,
        category: category || 'Academic',
        content,
        isImportant: Boolean(isImportant),
        postedBy: req.user.name,
      });
      return res.status(201).json({ success: true, message: 'Notice posted', notice });
    }

    const store = readLocalStore();
    const notice = {
      id: store.notices.length + 1,
      title,
      category: category || 'Academic',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      content,
      isImportant: Boolean(isImportant),
      postedBy: req.user.name,
    };
    store.notices.unshift(notice);
    writeLocalStore(store);

    res.status(201).json({ success: true, message: 'Notice posted', notice });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error posting notice' });
  }
};
