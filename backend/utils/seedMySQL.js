import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import {
  sequelize,
  User,
  Student,
  Attendance,
  Timetable,
  Result,
  Fee,
  Complaint,
  Notice,
} from '../models/sql/index.js';
import { initializeDatabase } from '../config/mysql.js';

dotenv.config();

const seedMySQL = async () => {
  try {
    console.log('🐬 Initializing MySQL database...');
    await initializeDatabase();
    await sequelize.authenticate();
    console.log('✅ Connected to MySQL Server!');

    // Re-create all tables cleanly
    await sequelize.sync({ force: true });
    console.log('🧹 Cleaned and synchronized all MySQL tables.');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Create Users
    const studentUser = await User.create({
      name: 'Debasish Pradhan',
      email: 'student@schoolerp.edu',
      password: hashedPassword,
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 91234 56789',
    });

    const facultyUser = await User.create({
      name: 'Mrs. Sunita Sharma',
      email: 'teacher@schoolerp.edu',
      password: hashedPassword,
      role: 'teacher',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 98765 43210',
    });

    const adminUser = await User.create({
      name: 'Chief Administrator',
      email: 'admin@schoolerp.edu',
      password: hashedPassword,
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      phoneNumber: '+91 90000 11111',
    });

    // 2. Create Primary & Additional Student Records (8 students total)
    const student = await Student.create({
      userId: studentUser.id,
      rollNumber: '18',
      registrationNumber: 'SCH-2022-10A-018',
      course: 'Secondary School (CBSE)',
      department: 'Class 10 - Section A',
      currentSemester: 10,
      batch: 'Class 10-A | Academic Year 2025-26',
      sgpa: 9.20,
      cgpa: 9.18,
      totalFee: 45000.00,
      paidFee: 41500.00,
      dueFee: 3500.00,
      proctorName: 'Mrs. Sunita Sharma',
      proctorEmail: 'sunita.sharma@schoolerp.edu',
      proctorPhone: '+91 98765 43210',
      proctorDepartment: 'Senior Science Teacher',
      proctorCabin: 'Classroom 10-A (2nd Floor)',
    });

    const extraStudentsSeed = [
      { name: 'Rohan Sharma', email: 'rohan@schoolerp.edu', rollNumber: '22CSE088', reg: 'REG-2022-CSE-088', dept: 'Class 10 - Section B', due: 0, sgpa: 8.60, cgpa: 8.55 },
      { name: 'Subham Mohanty', email: 'subham@schoolerp.edu', rollNumber: '11', reg: 'SCH-2022-10A-011', dept: 'Class 10 - Section A', due: 0, sgpa: 9.40, cgpa: 9.35 },
      { name: 'Ananya Patnaik', email: 'ananya@schoolerp.edu', rollNumber: '12', reg: 'SCH-2022-10A-012', dept: 'Class 10 - Section A', due: 2500, sgpa: 9.30, cgpa: 9.24 },
      { name: 'Priyanshu Rout', email: 'priyanshu@schoolerp.edu', rollNumber: '13', reg: 'SCH-2022-10A-013', dept: 'Class 10 - Section A', due: 0, sgpa: 8.90, cgpa: 8.85 },
      { name: 'Smaranika Behera', email: 'smaranika@schoolerp.edu', rollNumber: '14', reg: 'SCH-2022-10A-014', dept: 'Class 10 - Section A', due: 3500, sgpa: 8.80, cgpa: 8.76 },
      { name: 'Biswajit Nayak', email: 'biswajit@schoolerp.edu', rollNumber: '15', reg: 'SCH-2022-10B-015', dept: 'Class 10 - Section B', due: 1500, sgpa: 8.50, cgpa: 8.42 },
      { name: 'Ipsita Swain', email: 'ipsita@schoolerp.edu', rollNumber: '16', reg: 'SCH-2022-10B-016', dept: 'Class 10 - Section B', due: 0, sgpa: 9.00, cgpa: 8.95 },
    ];

    for (const st of extraStudentsSeed) {
      const u = await User.create({
        name: st.name,
        email: st.email,
        password: hashedPassword,
        role: 'student',
        phoneNumber: '+91 91234 567' + st.rollNumber.slice(-2),
      });
      const rec = await Student.create({
        userId: u.id,
        rollNumber: st.rollNumber,
        registrationNumber: st.reg,
        course: 'Secondary School (CBSE)',
        department: st.dept,
        currentSemester: 10,
        batch: `${st.dept.replace(' - Section ', '-')} | Academic Year 2025-26`,
        sgpa: st.sgpa,
        cgpa: st.cgpa,
        totalFee: 45000.00,
        paidFee: 45000.00 - st.due,
        dueFee: st.due,
        proctorName: st.dept.includes('Section B') ? 'Mr. R. K. Mishra' : 'Mrs. Sunita Sharma',
        proctorEmail: st.dept.includes('Section B') ? 'rk.mishra@schoolerp.edu' : 'sunita.sharma@schoolerp.edu',
        proctorPhone: '+91 98765 43210',
        proctorDepartment: st.dept.includes('Section B') ? 'Senior Mathematics Teacher' : 'Senior Science Teacher',
        proctorCabin: st.dept.includes('Section B') ? 'Classroom 10-B (2nd Floor)' : 'Classroom 10-A (2nd Floor)',
      });
      await Attendance.bulkCreate([
        { studentId: rec.id, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 34, absentClasses: 4, percentage: 89.47 },
        { studentId: rec.id, subject: 'Science', type: 'Theory', totalClasses: 36, presentClasses: 32, absentClasses: 4, percentage: 88.89 },
        { studentId: rec.id, subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentClasses: 30, absentClasses: 4, percentage: 88.24 },
        { studentId: rec.id, subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentClasses: 31, absentClasses: 5, percentage: 86.11 },
        { studentId: rec.id, subject: 'Odia', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
      ]);
      await Result.bulkCreate([
        { studentId: rec.id, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 88, grade: 'A2' },
        { studentId: rec.id, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 90, grade: 'A1' },
        { studentId: rec.id, semester: 10, subject: 'Chemistry', maxMarks: 100, marksObtained: 87, grade: 'A2' },
        { studentId: rec.id, semester: 10, subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 91, grade: 'A1' },
        { studentId: rec.id, semester: 10, subject: 'Odia', maxMarks: 100, marksObtained: 92, grade: 'A1' },
      ]);
    }

    // 3. Create Attendance Records
    await Attendance.bulkCreate([
      { studentId: student.id, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 36, absentClasses: 2, percentage: 94.74 },
      { studentId: student.id, subject: 'Science', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
      { studentId: student.id, subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentClasses: 31, absentClasses: 3, percentage: 91.18 },
      { studentId: student.id, subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentClasses: 32, absentClasses: 4, percentage: 88.89 },
      { studentId: student.id, subject: 'Odia', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
    ]);

    // 4. Create Timetable
    await Timetable.bulkCreate([
      { day: 'Monday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { day: 'Monday', periodNumber: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { day: 'Monday', periodNumber: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Lab', semester: 10 },
      { day: 'Monday', periodNumber: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Theory', semester: 10 },
      { day: 'Monday', periodNumber: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '12:15 PM', endTime: '01:00 PM', type: 'Theory', semester: 10 },
      { day: 'Tuesday', periodNumber: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { day: 'Tuesday', periodNumber: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { day: 'Tuesday', periodNumber: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory', semester: 10 },
      { day: 'Tuesday', periodNumber: 4, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Lab', semester: 10 },
    ]);

    // 5. Create Results
    await Result.bulkCreate([
      { studentId: student.id, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1' },
      { studentId: student.id, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 92, grade: 'A1' },
      { studentId: student.id, semester: 10, subject: 'Chemistry', maxMarks: 100, marksObtained: 90, grade: 'A1' },
      { studentId: student.id, semester: 10, subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 94, grade: 'A1' },
      { studentId: student.id, semester: 10, subject: 'Odia', maxMarks: 100, marksObtained: 91, grade: 'A1' },
    ]);

    // 6. Create Fees
    await Fee.bulkCreate([
      { studentId: student.id, purpose: 'Term 1 Tuition Fee', amount: 18000.00, date: '10 Apr 2025', status: 'Paid' },
      { studentId: student.id, purpose: 'School Transport / Bus Fee', amount: 15000.00, date: '15 Apr 2025', status: 'Paid' },
      { studentId: student.id, purpose: 'Annual Activity & Lab Fee', amount: 8500.00, date: '10 Jul 2025', status: 'Paid' },
      { studentId: student.id, purpose: 'Term 2 Tuition Fee', amount: 3500.00, date: '-', status: 'Due' },
    ]);

    // 7. Create Complaints
    await Complaint.bulkCreate([
      {
        ticketId: '#REQ-104',
        studentId: student.id,
        category: 'Leave Application',
        title: 'Medical Leave for 2 days',
        description: 'Absent on Monday & Tuesday due to viral fever. Doctor prescription attached.',
        priority: 'Medium',
        status: 'Under Review',
      },
      {
        ticketId: '#REQ-089',
        studentId: student.id,
        category: 'Transport / Bus',
        title: 'Bus Route 7 Stop Query',
        description: 'Requesting temporary stop change to City Center Gate 2 during road construction.',
        priority: 'Low',
        status: 'Resolved',
        adminResponse: 'Approved by Transport Office.',
      },
      {
        ticketId: '#REQ-067',
        studentId: student.id,
        category: 'Fee Receipt',
        title: 'Term 1 Fee Receipt Request',
        description: 'Need duplicate fee receipt copy for parent records.',
        priority: 'Medium',
        status: 'Resolved',
        adminResponse: 'Signed receipt updated and available in School Fees section.',
      },
    ]);

    console.log('🎉 [MySQL]: Successfully seeded all tables for School ERP!');
    console.log('----------------------------------------------------');
    console.log('Student Login:  18 / SCH-2022-10A-018 / student@schoolerp.edu');
    console.log('Teacher Login:  teacher@schoolerp.edu');
    console.log('Admin Login:    admin@schoolerp.edu');
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (err) {
    console.error('❌ [MySQL Seed Error]:', err.message);
    process.exit(1);
  }
};

seedMySQL();
