import mongoose from 'mongoose';
import Faculty from '../models/Faculty.js';
import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import {
  Faculty as FacultySQL,
  Student as StudentSQL,
  User as UserSQL,
  Attendance as AttendanceSQL,
} from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore, writeLocalStore } from '../config/localStore.js';

// @desc    Get Teacher / Faculty Dashboard
// @route   GET /api/teacher/dashboard (and /api/faculty/dashboard)
// @access  Private (Teacher, Admin)
export const getFacultyDashboard = async (req, res) => {
  try {
    let faculty = null;
    let studentsList = [];

    if (isMySQLConnected()) {
      faculty = await FacultySQL.findOne({ where: { userId: req.user.id } });
      const sqlStudents = await StudentSQL.findAll({
        include: [{ model: UserSQL, as: 'user', attributes: ['id', 'name', 'email'] }],
      });
      studentsList = sqlStudents.map((s) => ({
        id: s.rollNumber,
        studentId: s.id,
        name: s.user?.name || 'Student',
        department: s.department,
        status: 'Present',
      }));
    } else if (mongoose.connection.readyState === 1) {
      faculty = await Faculty.findOne({ user: req.user.id });
      const mStudents = await Student.find().populate('user', 'name email');
      studentsList = mStudents.map((s) => ({
        id: s.rollNumber,
        studentId: s._id,
        name: s.user?.name || 'Student',
        department: s.department,
        status: 'Present',
      }));
    } else {
      const store = readLocalStore();
      faculty = store.faculty.find((f) => String(f.userId) === String(req.user.id)) || null;
      studentsList = store.students.map((s) => {
        const u = store.users.find((usr) => String(usr.id) === String(s.userId));
        return {
          id: s.rollNumber,
          studentId: s.id,
          name: u?.name || 'Student',
          department: s.department,
          status: 'Present',
        };
      });
    }

    const assignedSubjects = faculty?.assignedSubjects || [
      { subjectName: 'Mathematics', subjectCode: 'MAT10', semester: 10, type: 'Theory' },
      { subjectName: 'Science', subjectCode: 'SCI10', semester: 10, type: 'Theory' },
      { subjectName: 'Chemistry', subjectCode: 'CHE10', semester: 10, type: 'Lab' },
      { subjectName: 'General Knowledge (GK)', subjectCode: 'GK10', semester: 10, type: 'Theory' },
      { subjectName: 'Odia', subjectCode: 'ODI10', semester: 10, type: 'Theory' },
    ];

    res.json({
      success: true,
      data: {
        faculty: {
          name: req.user.name,
          email: req.user.email,
          employeeId: faculty?.employeeId || 'TCH-ADMIN',
          department: faculty?.department || 'Secondary Wing (Classes 9 & 10)',
          designation: faculty?.designation || 'Teacher',
          avatar: req.user.avatar,
        },
        assignedSubjects,
        students: studentsList,
        totalStudentsTaught: studentsList.length || 120,
        classesToday: 2,
      },
    });
  } catch (error) {
    console.error('Teacher dashboard error:', error);
    res.status(500).json({ success: false, message: 'Error retrieving teacher dashboard data' });
  }
};

// @desc    Update Attendance for a subject
// @route   POST /api/teacher/attendance (and /api/faculty/attendance)
// @access  Private (Teacher, Admin)
export const markAttendance = async (req, res) => {
  try {
    const { studentId, subject, status, date } = req.body;
    if (!studentId || !subject || !status) {
      return res.status(400).json({ success: false, message: 'studentId, subject, and status are required' });
    }

    if (isMySQLConnected()) {
      let attendance = await AttendanceSQL.findOne({ where: { studentId, subject } });
      if (!attendance) {
        attendance = await AttendanceSQL.create({
          studentId,
          subject,
          totalClasses: 1,
          presentClasses: status === 'Present' ? 1 : 0,
          absentClasses: status === 'Absent' ? 1 : 0,
          percentage: status === 'Present' ? 100 : 0,
        });
      } else {
        attendance.totalClasses += 1;
        if (status === 'Present') attendance.presentClasses += 1;
        else if (status === 'Absent') attendance.absentClasses += 1;
        attendance.percentage = (attendance.presentClasses / attendance.totalClasses) * 100;
        await attendance.save();
      }
      return res.json({ success: true, message: 'Attendance recorded', attendance });
    }

    if (mongoose.connection.readyState === 1) {
      let attendance = await Attendance.findOne({ student: studentId, subject });
      if (!attendance) {
        attendance = new Attendance({
          student: studentId,
          subject,
          totalClasses: 1,
          presentClasses: status === 'Present' ? 1 : 0,
          absentClasses: status === 'Absent' ? 1 : 0,
          percentage: status === 'Present' ? 100 : 0,
          history: [{ date: date || new Date(), status, markedBy: req.user.name }],
        });
      } else {
        attendance.totalClasses += 1;
        if (status === 'Present') attendance.presentClasses += 1;
        else if (status === 'Absent') attendance.absentClasses += 1;
        attendance.percentage = (attendance.presentClasses / attendance.totalClasses) * 100;
        attendance.history.push({ date: date || new Date(), status, markedBy: req.user.name });
      }
      await attendance.save();
      return res.json({ success: true, message: 'Attendance recorded', attendance });
    }

    const store = readLocalStore();
    let attendance = store.attendance.find(
      (a) => String(a.studentId) === String(studentId) && a.subject === subject
    );
    if (!attendance) {
      attendance = {
        id: store.attendance.length + 1,
        studentId,
        subject,
        type: 'Theory',
        totalClasses: 1,
        presentClasses: status === 'Present' ? 1 : 0,
        absentClasses: status === 'Absent' ? 1 : 0,
        percentage: status === 'Present' ? 100 : 0,
      };
      store.attendance.push(attendance);
    } else {
      attendance.totalClasses += 1;
      if (status === 'Present') attendance.presentClasses += 1;
      else if (status === 'Absent') attendance.absentClasses += 1;
      attendance.percentage = Number(((attendance.presentClasses / attendance.totalClasses) * 100).toFixed(2));
    }
    writeLocalStore(store);
    res.json({ success: true, message: 'Attendance recorded', attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to record attendance' });
  }
};
