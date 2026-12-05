import mongoose from 'mongoose';
import Complaint from '../models/Complaint.js';
import Student from '../models/Student.js';
import { Complaint as ComplaintSQL, Student as StudentSQL, User as UserSQL } from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore, writeLocalStore } from '../config/localStore.js';

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private (Student)
export const createComplaint = async (req, res) => {
  try {
    const { category, title, description, priority } = req.body;
    if (!category || !title || !description) {
      return res.status(400).json({ success: false, message: 'Please provide category, title, and description' });
    }

    const ticketId = `#CMP${Math.floor(1000 + Math.random() * 9000)}`;
    const attachmentUrl = req.file ? `/uploads/${req.file.filename}` : '';

    if (isMySQLConnected()) {
      const student = await StudentSQL.findOne({ where: { userId: req.user.id } });
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student record not found' });
      }
      const complaint = await ComplaintSQL.create({
        ticketId,
        studentId: student.id,
        category,
        title,
        description,
        priority: priority || 'Medium',
        attachment: attachmentUrl,
        status: 'Under Review',
      });
      return res.status(201).json({ success: true, message: 'Complaint submitted successfully', complaint });
    }

    if (mongoose.connection.readyState === 1) {
      const student = await Student.findOne({ user: req.user.id });
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student record not found' });
      }
      const complaint = await Complaint.create({
        ticketId,
        student: student._id,
        category,
        title,
        description,
        priority: priority || 'Medium',
        attachment: attachmentUrl,
        status: 'Under Review',
      });
      return res.status(201).json({ success: true, message: 'Complaint submitted successfully', complaint });
    }

    const store = readLocalStore();
    const student = store.students.find((s) => String(s.userId) === String(req.user.id));
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student record not found' });
    }
    const newId = String(Date.now());
    const complaint = {
      id: store.complaints.length + 1,
      _id: newId,
      ticketId,
      studentId: student.id,
      category,
      title,
      description,
      priority: priority || 'Medium',
      attachment: attachmentUrl,
      status: 'Under Review',
      adminResponse: '',
      createdAt: new Date().toISOString().split('T')[0],
    };
    store.complaints.unshift(complaint);
    writeLocalStore(store);

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint,
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ success: false, message: 'Failed to create complaint' });
  }
};

// @desc    Get current student's complaints only
// @route   GET /api/complaints/my
// @access  Private (Student)
export const getMyComplaints = async (req, res) => {
  try {
    if (isMySQLConnected()) {
      const student = await StudentSQL.findOne({ where: { userId: req.user.id } });
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student profile not found' });
      }
      const complaints = await ComplaintSQL.findAll({
        where: { studentId: student.id },
        order: [['createdAt', 'DESC']],
      });
      return res.json({ success: true, complaints });
    }

    if (mongoose.connection.readyState === 1) {
      const student = await Student.findOne({ user: req.user.id });
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student profile not found' });
      }
      const complaints = await Complaint.find({ student: student._id }).sort({ createdAt: -1 });
      return res.json({ success: true, complaints });
    }

    const store = readLocalStore();
    const student = store.students.find((s) => String(s.userId) === String(req.user.id));
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }
    const complaints = store.complaints.filter((c) => String(c.studentId) === String(student.id));
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching complaints' });
  }
};

// @desc    Get all complaints (Admin/Teacher)
// @route   GET /api/complaints
// @access  Private (Admin, Teacher)
export const getAllComplaints = async (req, res) => {
  try {
    if (isMySQLConnected()) {
      const complaints = await ComplaintSQL.findAll({
        include: [
          {
            model: StudentSQL,
            as: 'student',
            include: [{ model: UserSQL, as: 'user', attributes: ['id', 'name', 'email'] }],
          },
        ],
        order: [['createdAt', 'DESC']],
      });
      return res.json({ success: true, count: complaints.length, complaints });
    }

    if (mongoose.connection.readyState === 1) {
      const complaints = await Complaint.find()
        .populate({
          path: 'student',
          populate: { path: 'user', select: 'name email' },
        })
        .sort({ createdAt: -1 });
      return res.json({ success: true, count: complaints.length, complaints });
    }

    const store = readLocalStore();
    const complaints = store.complaints.map((c) => {
      const student = store.students.find((s) => String(s.id) === String(c.studentId));
      const user = student ? store.users.find((u) => String(u.id) === String(student.userId)) : null;
      return {
        ...c,
        student: student
          ? {
              id: student.id,
              rollNumber: student.rollNumber,
              user: user ? { id: user.id, name: user.name, email: user.email } : null,
            }
          : null,
      };
    });
    res.json({ success: true, count: complaints.length, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching all complaints' });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private (Admin, Teacher)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminResponse } = req.body;

    if (isMySQLConnected()) {
      const complaint = await ComplaintSQL.findByPk(req.params.id);
      if (!complaint) {
        return res.status(404).json({ success: false, message: 'Complaint not found' });
      }
      if (status) complaint.status = status;
      if (adminResponse !== undefined) complaint.adminResponse = adminResponse;
      await complaint.save();
      return res.json({ success: true, message: 'Complaint updated successfully', complaint });
    }

    if (mongoose.connection.readyState === 1) {
      const complaint = await Complaint.findById(req.params.id);
      if (!complaint) {
        return res.status(404).json({ success: false, message: 'Complaint not found' });
      }
      if (status) complaint.status = status;
      if (adminResponse !== undefined) complaint.adminResponse = adminResponse;
      if (status === 'Resolved') complaint.resolvedAt = new Date();
      await complaint.save();
      return res.json({ success: true, message: 'Complaint updated successfully', complaint });
    }

    const store = readLocalStore();
    const complaint = store.complaints.find(
      (c) => String(c.id) === String(req.params.id) || String(c._id) === String(req.params.id)
    );
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    if (status) complaint.status = status;
    if (adminResponse !== undefined) complaint.adminResponse = adminResponse;
    writeLocalStore(store);
    res.json({ success: true, message: 'Complaint updated successfully', complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating complaint' });
  }
};
