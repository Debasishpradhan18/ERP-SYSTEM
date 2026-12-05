import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Faculty from '../models/Faculty.js';
import Attendance from '../models/Attendance.js';
import Timetable from '../models/Timetable.js';
import Result from '../models/Result.js';
import Fee from '../models/Fee.js';
import Complaint from '../models/Complaint.js';
import Notice from '../models/Notice.js';

dotenv.config();

const seedAll = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus_erp');
    console.log('🌱 Connected to MongoDB for seeding...');

    // Clear existing collections
    await User.deleteMany();
    await Student.deleteMany();
    await Faculty.deleteMany();
    await Attendance.deleteMany();
    await Timetable.deleteMany();
    await Result.deleteMany();
    await Fee.deleteMany();
    await Complaint.deleteMany();
    await Notice.deleteMany();

    console.log('🧹 Cleared existing data.');

    // 1. Create Users
    const studentUser = await User.create({
      name: 'Debasish Pradhan',
      email: 'student@schoolerp.edu',
      password: 'password123',
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 91234 56789',
    });

    const facultyUser = await User.create({
      name: 'Mrs. Sunita Sharma',
      email: 'teacher@schoolerp.edu',
      password: 'password123',
      role: 'teacher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 98765 43210',
    });

    const adminUser = await User.create({
      name: 'Chief Administrator',
      email: 'admin@schoolerp.edu',
      password: 'password123',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 90000 11111',
    });

    // 2. Create Student Profile
    const student = await Student.create({
      user: studentUser._id,
      rollNumber: '18',
      registrationNumber: 'SCH-2022-10A-018',
      course: 'Secondary School (CBSE)',
      department: 'Class 10 - Section A',
      currentSemester: 10,
      batch: 'Class 10-A | Academic Year 2025-26',
      sgpa: 9.20,
      cgpa: 9.18,
      totalFee: 45000,
      paidFee: 41500,
      dueFee: 3500,
      proctor: {
        name: 'Mrs. Sunita Sharma',
        email: 'sunita.sharma@schoolerp.edu',
        phone: '+91 98765 43210',
        department: 'Senior Science Teacher',
        cabin: 'Classroom 10-A (2nd Floor)',
      },
    });

    // 3. Create Teacher Profile
    await Faculty.create({
      user: facultyUser._id,
      employeeId: 'TCH-2020-014',
      department: 'Secondary Wing (Classes 9 & 10)',
      designation: 'Senior Science Teacher & Class 10-A Teacher',
      assignedSubjects: [
        { subjectName: 'Mathematics', subjectCode: 'MAT10', semester: 10, type: 'Theory' },
        { subjectName: 'Science', subjectCode: 'SCI10', semester: 10, type: 'Theory' },
        { subjectName: 'Chemistry', subjectCode: 'CHE10', semester: 10, type: 'Lab' },
        { subjectName: 'General Knowledge (GK)', subjectCode: 'GK10', semester: 10, type: 'Theory' },
        { subjectName: 'Odia', subjectCode: 'ODI10', semester: 10, type: 'Theory' },
      ],
    });

    // 4. Create Attendance Records (School Syllabus)
    const attendances = [
      { subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 36, absentClasses: 2, percentage: 94.74 },
      { subject: 'Science', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
      { subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentClasses: 31, absentClasses: 3, percentage: 91.18 },
      { subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentClasses: 32, absentClasses: 4, percentage: 88.89 },
      { subject: 'Odia', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
    ];

    for (const att of attendances) {
      await Attendance.create({
        student: student._id,
        ...att,
      });
    }

    // 5. Create Timetable records (School Syllabus)
    const timetableData = [
      { day: 'Monday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory' },
      { day: 'Monday', periodNumber: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory' },
      { day: 'Monday', periodNumber: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Lab' },
      { day: 'Monday', periodNumber: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Theory' },
      { day: 'Monday', periodNumber: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '12:15 PM', endTime: '01:00 PM', type: 'Theory' },

      { day: 'Tuesday', periodNumber: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory' },
      { day: 'Tuesday', periodNumber: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory' },
      { day: 'Tuesday', periodNumber: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory' },
      { day: 'Tuesday', periodNumber: 4, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Lab' },

      { day: 'Wednesday', periodNumber: 1, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory' },
      { day: 'Wednesday', periodNumber: 2, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Lab' },
      { day: 'Wednesday', periodNumber: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory' },

      { day: 'Thursday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory' },
      { day: 'Thursday', periodNumber: 2, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory' },

      { day: 'Friday', periodNumber: 1, subject: 'Chemistry Practical', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '08:30 AM', endTime: '10:00 AM', type: 'Lab' },
      { day: 'Friday', periodNumber: 2, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory' },
    ];

    await Timetable.insertMany(timetableData);

    // 6. Create School Report Card Results
    await Result.create({
      student: student._id,
      semester: 10,
      academicYear: '2025-2026',
      sgpa: 9.20,
      cgpa: 9.18,
      scores: [
        { subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1', internalMarks: 49, externalMarks: 46 },
        { subject: 'Science', maxMarks: 100, marksObtained: 92, grade: 'A1', internalMarks: 47, externalMarks: 45 },
        { subject: 'Chemistry', maxMarks: 100, marksObtained: 90, grade: 'A1', internalMarks: 46, externalMarks: 44 },
        { subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 94, grade: 'A1', internalMarks: 48, externalMarks: 46 },
        { subject: 'Odia', maxMarks: 100, marksObtained: 91, grade: 'A1', internalMarks: 48, externalMarks: 43 },
      ],
    });

    // 7. Create Fee Record
    await Fee.create({
      student: student._id,
      semester: 10,
      totalFee: 45000,
      paidAmount: 41500,
      dueAmount: 3500,
      dueDate: '30 Apr 2026',
      history: [
        { purpose: 'Term 1 Tuition Fee', amount: 18000, date: '10 Apr 2025', status: 'Paid', transactionId: 'TXN-98412' },
        { purpose: 'School Transport / Bus Fee', amount: 15000, date: '15 Apr 2025', status: 'Paid', transactionId: 'TXN-98934' },
        { purpose: 'Annual Activity & Lab Fee', amount: 8500, date: '10 Jul 2025', status: 'Paid', transactionId: 'TXN-99102' },
        { purpose: 'Term 2 Tuition Fee', amount: 3500, date: '-', status: 'Due' },
      ],
    });

    // 8. Create Requests / Leave Applications
    await Complaint.create([
      {
        ticketId: '#REQ-104',
        student: student._id,
        category: 'Leave Application',
        title: 'Medical Leave for 2 days',
        description: 'Absent on Monday & Tuesday due to viral fever. Doctor prescription attached.',
        priority: 'Medium',
        status: 'Under Review',
      },
      {
        ticketId: '#REQ-089',
        student: student._id,
        category: 'Transport / Bus',
        title: 'Bus Route 7 Stop Query',
        description: 'Requesting temporary stop change to City Center Gate 2 during road construction.',
        priority: 'Low',
        status: 'Resolved',
        resolvedAt: new Date(),
        adminResponse: 'Approved by Transport Office.',
      },
      {
        ticketId: '#REQ-067',
        student: student._id,
        category: 'Fee Receipt',
        title: 'Term 1 Fee Receipt Request',
        description: 'Need duplicate fee receipt copy for parent records.',
        priority: 'Medium',
        status: 'Resolved',
        resolvedAt: new Date(),
        adminResponse: 'Signed receipt updated and available in School Fees section.',
      },
    ]);

    // 9. Create School Notices
    await Notice.create([
      {
        title: 'Term 2 Final Examination Schedule Announced',
        category: 'Examination',
        content: 'The Class 10 Term 2 Examinations will commence from 16th Feb 2026. Students are requested to check the schedule tab.',
        isImportant: true,
      },
      {
        title: 'Monthly Parent-Teacher Meeting (PTM) Notice',
        category: 'Events',
        content: 'Monthly PTM for Class 10 is scheduled this Saturday at 10:00 AM in respective classrooms.',
        isImportant: true,
      },
      {
        title: 'Science & Chemistry Practical Record Submission',
        category: 'Academic',
        content: 'All Class 10 students must submit their signed Science & Chemistry lab practical notebooks before Friday.',
        isImportant: false,
      },
    ]);

    console.log('✅ Demo Data Seeded Successfully!');
    console.log('----------------------------------------------------');
    console.log('Credentials:');
    console.log('Student Login:  18 / student@schoolerp.edu / password123');
    console.log('Teacher Login:  teacher@schoolerp.edu / password123');
    console.log('Admin Login:    admin@schoolerp.edu   / password123');
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
};

seedAll();
