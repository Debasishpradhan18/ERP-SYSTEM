import mongoose from 'mongoose';
import Student from '../models/Student.js';
import Attendance from '../models/Attendance.js';
import Timetable from '../models/Timetable.js';
import Result from '../models/Result.js';
import Fee from '../models/Fee.js';
import Complaint from '../models/Complaint.js';
import {
  Student as StudentSQL,
  Attendance as AttendanceSQL,
  Timetable as TimetableSQL,
  Result as ResultSQL,
  Fee as FeeSQL,
  Complaint as ComplaintSQL,
} from '../models/sql/index.js';
import { isMySQLConnected } from '../config/mysql.js';
import { readLocalStore } from '../config/localStore.js';

const getStudentRecord = async (userId) => {
  if (isMySQLConnected()) {
    return await StudentSQL.findOne({ where: { userId } });
  }
  if (mongoose.connection.readyState === 1) {
    return await Student.findOne({ user: userId });
  }
  const store = readLocalStore();
  return store.students.find((s) => String(s.userId) === String(userId)) || null;
};

// @desc    Get Student Dashboard Overview (own records only)
// @route   GET /api/student/dashboard
// @access  Private (Student)
export const getStudentDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    const student = await getStudentRecord(userId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found for your account',
      });
    }

    const studentInfo = {
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      rollNumber: student.rollNumber,
      admissionNumber: student.registrationNumber,
      department: student.department,
      batch: student.batch,
      course: student.course,
      currentSemester: student.currentSemester,
      sgpa: student.sgpa,
      cgpa: student.cgpa,
      percentage: student.percentage || '91.8%',
      grade: student.grade || 'A1',
      rank: student.rank || '3rd in Class',
      bloodGroup: student.bloodGroup || 'O+',
      parentName: student.parentName || 'Parent / Guardian',
      parentPhone: student.parentPhone || '',
      busRoute: student.busRoute || 'School Transport',
      proctor: {
        name: student.proctorName || student.proctor?.name || 'Class Teacher',
        phone: student.proctorPhone || student.proctor?.phone || '',
        email: student.proctorEmail || student.proctor?.email || '',
        department: student.proctorDepartment || student.proctor?.department || student.department,
        cabin: student.proctorCabin || student.proctor?.cabin || '',
      },
    };

    let attendanceRecords = [];
    let timetableRecords = [];
    let openComplaintsCount = 0;

    if (isMySQLConnected()) {
      attendanceRecords = await AttendanceSQL.findAll({ where: { studentId: student.id } });
      timetableRecords = await TimetableSQL.findAll({
        where: { semester: student.currentSemester },
        order: [['periodNumber', 'ASC']],
      });
      openComplaintsCount = await ComplaintSQL.count({
        where: { studentId: student.id, status: ['Submitted', 'Under Review', 'In Progress'] },
      });
    } else if (mongoose.connection.readyState === 1) {
      attendanceRecords = await Attendance.find({ student: student._id });
      timetableRecords = await Timetable.find({ semester: student.currentSemester }).sort({ periodNumber: 1 });
      openComplaintsCount = await Complaint.countDocuments({
        student: student._id,
        status: { $in: ['Submitted', 'Under Review', 'In Progress'] },
      });
    } else {
      const store = readLocalStore();
      attendanceRecords = store.attendance.filter((a) => String(a.studentId) === String(student.id));
      timetableRecords = store.timetable.filter((t) => t.semester === student.currentSemester);
      openComplaintsCount = store.complaints.filter(
        (c) =>
          String(c.studentId) === String(student.id) &&
          ['Submitted', 'Under Review', 'In Progress'].includes(c.status)
      ).length;
    }

    const totalClasses = attendanceRecords.reduce((acc, curr) => acc + (curr.totalClasses || 0), 0);
    const presentClasses = attendanceRecords.reduce((acc, curr) => acc + (curr.presentClasses || 0), 0);
    const overallPercentage = totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(2) : '0.00';

    const theoryRecs = attendanceRecords.filter((r) => r.type === 'Theory');
    const labRecs = attendanceRecords.filter((r) => r.type === 'Lab');
    const theoryTotal = theoryRecs.reduce((acc, r) => acc + (r.totalClasses || 0), 0);
    const theoryPresent = theoryRecs.reduce((acc, r) => acc + (r.presentClasses || 0), 0);
    const labTotal = labRecs.reduce((acc, r) => acc + (r.totalClasses || 0), 0);
    const labPresent = labRecs.reduce((acc, r) => acc + (r.presentClasses || 0), 0);

    const theoryPct = theoryTotal > 0 ? Math.round((theoryPresent / theoryTotal) * 100) : Math.round(Number(overallPercentage));
    const labPct = labTotal > 0 ? Math.round((labPresent / labTotal) * 100) : Math.round(Number(overallPercentage));

    const dueAmount = Number(student.dueFee ?? 0);
    const totalFee = Number(student.totalFee ?? 0);
    const paidFee = Number(student.paidFee ?? 0);

    const mondayOrFirstDay = timetableRecords.filter((t) => t.day === 'Monday');
    const todaySchedule = (mondayOrFirstDay.length ? mondayOrFirstDay : timetableRecords).slice(0, 6).map((item, idx) => ({
      id: item.id || item._id || idx + 1,
      subject: item.subject,
      faculty: item.faculty,
      room: item.room,
      time: `${item.startTime} - ${item.endTime}`,
      type: item.type || `Period ${idx + 1}`,
    }));

    res.json({
      success: true,
      data: {
        student: studentInfo,
        cards: {
          attendance: {
            title: 'Attendance',
            percentage: `${overallPercentage}%`,
            status: Number(overallPercentage) >= 75 ? 'On Track' : 'Low',
            color: '#079BB5',
          },
          examination: {
            title: 'Report Card',
            sgpa: studentInfo.sgpa,
            cgpa: studentInfo.cgpa,
            percentage: studentInfo.percentage,
            grade: studentInfo.grade,
            rank: studentInfo.rank,
            color: '#16A34A',
          },
          proctor: {
            title: 'Class Teacher',
            name: studentInfo.proctor.name,
            phone: studentInfo.proctor.phone,
            color: '#475569',
          },
          dueAmount: {
            title: 'School Fees',
            dueAmount,
            totalFee,
            paidFee,
            color: '#DC3545',
          },
          timetable: {
            title: 'Timetable',
            todayTotal: todaySchedule.length,
            color: '#7C3AED',
          },
          raiseProblem: {
            title: 'Leave / Help',
            activeTickets: openComplaintsCount,
            color: '#EA8000',
          },
        },
        attendanceOverview: {
          theory: theoryPct,
          lab: labPct,
          total: Math.round(Number(overallPercentage)),
        },
        todayTimetable: todaySchedule,
      },
    });
  } catch (error) {
    console.error('Student dashboard error:', error);
    res.status(500).json({ success: false, message: 'Error retrieving student dashboard data' });
  }
};

// @desc    Get Detailed Attendance (own records only)
// @route   GET /api/student/attendance
// @access  Private (Student)
export const getStudentAttendance = async (req, res) => {
  try {
    const student = await getStudentRecord(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    let records = [];
    if (isMySQLConnected()) {
      records = await AttendanceSQL.findAll({ where: { studentId: student.id } });
    } else if (mongoose.connection.readyState === 1) {
      records = await Attendance.find({ student: student._id });
    } else {
      const store = readLocalStore();
      records = store.attendance.filter((a) => String(a.studentId) === String(student.id));
    }

    const totalClasses = records.reduce((acc, curr) => acc + (curr.totalClasses || 0), 0);
    const presentClasses = records.reduce((acc, curr) => acc + (curr.presentClasses || 0), 0);
    const absentClasses = records.reduce((acc, curr) => acc + (curr.absentClasses || 0), 0);
    const overallPercentage = totalClasses > 0 ? `${((presentClasses / totalClasses) * 100).toFixed(2)}%` : '0.00%';

    res.json({
      success: true,
      summary: {
        totalClasses,
        presentClasses,
        absentClasses,
        overallPercentage,
      },
      records: records.map((r) => {
        const pct = Number(r.percentage || 0);
        return {
          id: r.id || r._id,
          subject: r.subject,
          type: r.type,
          total: r.totalClasses,
          present: r.presentClasses,
          absent: r.absentClasses,
          percentage: `${pct.toFixed(2)}%`,
          status: pct >= 75 ? 'Safe' : pct >= 65 ? 'Warning' : 'Critical',
        };
      }),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching attendance' });
  }
};

// @desc    Get Examination Details & Results (own records only)
// @route   GET /api/student/examination
// @access  Private (Student)
export const getStudentExamination = async (req, res) => {
  try {
    const student = await getStudentRecord(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    let results = [];
    if (isMySQLConnected()) {
      const rows = await ResultSQL.findAll({ where: { studentId: student.id, semester: student.currentSemester } });
      results = rows.map((r, idx) => ({
        id: r.id || idx + 1,
        subject: r.subject,
        maxMarks: r.maxMarks,
        marksObtained: r.marksObtained,
        grade: r.grade,
        internalMarks: r.internalMarks,
        externalMarks: r.externalMarks,
      }));
    } else if (mongoose.connection.readyState === 1) {
      const resultDoc = await Result.findOne({ student: student._id, semester: student.currentSemester });
      results = resultDoc ? resultDoc.scores : [];
    } else {
      const store = readLocalStore();
      results = store.results.filter(
        (r) => String(r.studentId) === String(student.id) && r.semester === student.currentSemester
      );
    }

    const schedule = [
      { id: 1, subject: 'Mathematics', date: '16 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
      { id: 2, subject: 'Science', date: '19 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
      { id: 3, subject: 'Chemistry', date: '22 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Chemistry Lab' },
      { id: 4, subject: 'General Knowledge (GK)', date: '25 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
      { id: 5, subject: 'Odia', date: '28 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    ];

    res.json({
      success: true,
      currentSemester: student.currentSemester,
      sgpa: student.sgpa,
      cgpa: student.cgpa,
      percentage: student.percentage || '91.8%',
      grade: student.grade || 'A1',
      rank: student.rank || '3rd in Class',
      schedule,
      results,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching exam details' });
  }
};

// @desc    Get Timetable (own semester/class)
// @route   GET /api/student/timetable
// @access  Private (Student)
export const getStudentTimetable = async (req, res) => {
  try {
    const student = await getStudentRecord(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    let entries = [];
    if (isMySQLConnected()) {
      entries = await TimetableSQL.findAll({
        where: { semester: student.currentSemester },
        order: [['periodNumber', 'ASC']],
      });
    } else if (mongoose.connection.readyState === 1) {
      entries = await Timetable.find({ semester: student.currentSemester }).sort({ day: 1, periodNumber: 1 });
    } else {
      const store = readLocalStore();
      entries = store.timetable.filter((t) => t.semester === student.currentSemester);
    }

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const weekly = days.map((day) => ({
      day,
      classes: entries
        .filter((e) => e.day === day)
        .map((e, idx) => ({
          id: e.id || e._id || idx + 1,
          subject: e.subject,
          faculty: e.faculty,
          room: e.room,
          time: `${e.startTime} - ${e.endTime}`,
        })),
    }));

    const today = weekly[0]?.classes || [];

    res.json({
      success: true,
      today,
      weekly,
      timetable: entries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching timetable' });
  }
};

// @desc    Get Fee Details (own records only)
// @route   GET /api/student/fees
// @access  Private (Student)
export const getStudentFees = async (req, res) => {
  try {
    const student = await getStudentRecord(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    let history = [];
    let totalFee = Number(student.totalFee ?? 0);
    let paidAmount = Number(student.paidFee ?? 0);
    let dueAmount = Number(student.dueFee ?? 0);
    let dueDate = '30 Apr 2026';

    if (isMySQLConnected()) {
      const rows = await FeeSQL.findAll({ where: { studentId: student.id } });
      history = rows.map((f, idx) => ({
        id: f.id || idx + 1,
        purpose: f.purpose,
        amount: Number(f.amount),
        date: f.date,
        status: f.status,
      }));
    } else if (mongoose.connection.readyState === 1) {
      const feeRecord = await Fee.findOne({ student: student._id });
      if (feeRecord) {
        totalFee = feeRecord.totalFee;
        paidAmount = feeRecord.paidAmount;
        dueAmount = feeRecord.dueAmount;
        dueDate = feeRecord.dueDate;
        history = feeRecord.history;
      }
    } else {
      const store = readLocalStore();
      history = store.fees.filter((f) => String(f.studentId) === String(student.id));
    }

    res.json({
      success: true,
      totalFee,
      paidAmount,
      dueAmount,
      dueDate,
      history,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching fees' });
  }
};
