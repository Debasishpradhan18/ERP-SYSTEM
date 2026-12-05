import mongoose from 'mongoose';
import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import Complaint from '../models/Complaint.js';
import {
  User as UserSQL,
  Student as StudentSQL,
  Faculty as FacultySQL,
  Complaint as ComplaintSQL,
} from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore } from '../config/localStore.js';

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
export const getAdminDashboard = async (req, res) => {
  try {
    let studentCount = 0;
    let facultyCount = 0;
    let pendingComplaints = 0;
    let inProgressComplaints = 0;
    let resolvedComplaints = 0;
    let rejectedComplaints = 0;

    if (isMySQLConnected()) {
      studentCount = await StudentSQL.count();
      facultyCount = await FacultySQL.count();
      pendingComplaints = await ComplaintSQL.count({ where: { status: 'Submitted' } });
      inProgressComplaints = await ComplaintSQL.count({ where: { status: ['Under Review', 'In Progress'] } });
      resolvedComplaints = await ComplaintSQL.count({ where: { status: 'Resolved' } });
      rejectedComplaints = await ComplaintSQL.count({ where: { status: 'Rejected' } });
    } else if (mongoose.connection.readyState === 1) {
      studentCount = await Student.countDocuments();
      facultyCount = await Faculty.countDocuments();
      pendingComplaints = await Complaint.countDocuments({ status: 'Submitted' });
      inProgressComplaints = await Complaint.countDocuments({ status: { $in: ['Under Review', 'In Progress'] } });
      resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
      rejectedComplaints = await Complaint.countDocuments({ status: 'Rejected' });
    } else {
      const store = readLocalStore();
      studentCount = store.students.length;
      facultyCount = store.faculty.length;
      pendingComplaints = store.complaints.filter((c) => c.status === 'Submitted').length;
      inProgressComplaints = store.complaints.filter((c) => ['Under Review', 'In Progress'].includes(c.status)).length;
      resolvedComplaints = store.complaints.filter((c) => c.status === 'Resolved').length;
      rejectedComplaints = store.complaints.filter((c) => c.status === 'Rejected').length;
    }

    const openComplaintsCount = pendingComplaints + inProgressComplaints;

    res.json({
      success: true,
      stats: {
        totalStudents: studentCount,
        totalFaculty: facultyCount,
        totalDepartments: 6,
        openComplaints: openComplaintsCount,
      },
      attendanceSummary: {
        present: 88,
        absent: 12,
      },
      complaintsOverview: [
        { name: 'Pending', count: pendingComplaints, fill: '#EAB308' },
        { name: 'In Progress', count: inProgressComplaints, fill: '#3B82F6' },
        { name: 'Resolved', count: resolvedComplaints, fill: '#16A34A' },
        { name: 'Rejected', count: rejectedComplaints, fill: '#DC3545' },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving admin stats' });
  }
};

// @desc    Get All Students
// @route   GET /api/admin/students
// @access  Private (Admin)
export const getAllStudents = async (req, res) => {
  try {
    let students = [];
    if (isMySQLConnected()) {
      students = await StudentSQL.findAll({
        include: [{ model: UserSQL, as: 'user', attributes: ['id', 'name', 'email', 'avatar', 'phoneNumber'] }],
      });
    } else if (mongoose.connection.readyState === 1) {
      students = await Student.find().populate('user', 'name email avatar phoneNumber');
    } else {
      const store = readLocalStore();
      students = store.students.map((s) => {
        const u = store.users.find((usr) => String(usr.id) === String(s.userId));
        return {
          ...s,
          user: u
            ? { id: u.id, name: u.name, email: u.email, avatar: u.avatar, phoneNumber: u.phoneNumber }
            : null,
        };
      });
    }
    res.json({ success: true, count: students.length, students });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching students' });
  }
};

// @desc    Get All Teachers / Faculty
// @route   GET /api/admin/faculty
// @access  Private (Admin)
export const getAllFaculty = async (req, res) => {
  try {
    let faculty = [];
    if (isMySQLConnected()) {
      faculty = await FacultySQL.findAll({
        include: [{ model: UserSQL, as: 'user', attributes: ['id', 'name', 'email', 'avatar', 'phoneNumber'] }],
      });
    } else if (mongoose.connection.readyState === 1) {
      faculty = await Faculty.find().populate('user', 'name email avatar phoneNumber');
    } else {
      const store = readLocalStore();
      faculty = store.faculty.map((f) => {
        const u = store.users.find((usr) => String(usr.id) === String(f.userId));
        return {
          ...f,
          user: u
            ? { id: u.id, name: u.name, email: u.email, avatar: u.avatar, phoneNumber: u.phoneNumber }
            : null,
        };
      });
    }
    res.json({ success: true, count: faculty.length, faculty });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching faculty' });
  }
};
