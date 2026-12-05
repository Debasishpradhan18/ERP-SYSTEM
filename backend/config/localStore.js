import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'erp_store.json');

const EXTRA_STUDENTS = [
  {
    userId: 5,
    studentId: 3,
    name: 'Subham Mohanty',
    email: 'subham@schoolerp.edu',
    rollNumber: '11',
    registrationNumber: 'SCH-2022-10A-011',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Academic Year 2025-26',
    phoneNumber: '+91 91234 56711',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    sgpa: 9.4,
    cgpa: 9.35,
    percentage: '93.5%',
    grade: 'A1',
    rank: '1st in Class',
    bloodGroup: 'A+',
    parentName: 'Mr. Prakash Mohanty',
    parentPhone: '+91 98765 11111',
    busRoute: 'Bus Route 2 (Station Square)',
    dueFee: 0,
    marksOffset: 2,
  },
  {
    userId: 6,
    studentId: 4,
    name: 'Ananya Patnaik',
    email: 'ananya@schoolerp.edu',
    rollNumber: '12',
    registrationNumber: 'SCH-2022-10A-012',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Academic Year 2025-26',
    phoneNumber: '+91 91234 56712',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80',
    sgpa: 9.3,
    cgpa: 9.24,
    percentage: '92.4%',
    grade: 'A1',
    rank: '2nd in Class',
    bloodGroup: 'B+',
    parentName: 'Mrs. Ipsita Patnaik',
    parentPhone: '+91 98765 22222',
    busRoute: 'Bus Route 7 (City Center)',
    dueFee: 2500,
    marksOffset: 1,
  },
  {
    userId: 7,
    studentId: 5,
    name: 'Priyanshu Rout',
    email: 'priyanshu@schoolerp.edu',
    rollNumber: '13',
    registrationNumber: 'SCH-2022-10A-013',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Academic Year 2025-26',
    phoneNumber: '+91 91234 56713',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    sgpa: 8.9,
    cgpa: 8.85,
    percentage: '88.5%',
    grade: 'A2',
    rank: '4th in Class',
    bloodGroup: 'O+',
    parentName: 'Mr. Bijay Rout',
    parentPhone: '+91 98765 33333',
    busRoute: 'Bus Route 4 (Khandagiri)',
    dueFee: 0,
    marksOffset: -3,
  },
  {
    userId: 8,
    studentId: 6,
    name: 'Smaranika Behera',
    email: 'smaranika@schoolerp.edu',
    rollNumber: '14',
    registrationNumber: 'SCH-2022-10A-014',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Academic Year 2025-26',
    phoneNumber: '+91 91234 56714',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=250&q=80',
    sgpa: 8.8,
    cgpa: 8.76,
    percentage: '87.6%',
    grade: 'A2',
    rank: '5th in Class',
    bloodGroup: 'AB+',
    parentName: 'Mr. Manoranjan Behera',
    parentPhone: '+91 98765 44444',
    busRoute: 'Bus Route 1 (Patia)',
    dueFee: 3500,
    marksOffset: -4,
  },
  {
    userId: 9,
    studentId: 7,
    name: 'Biswajit Nayak',
    email: 'biswajit@schoolerp.edu',
    rollNumber: '15',
    registrationNumber: 'SCH-2022-10B-015',
    department: 'Class 10 - Section B',
    batch: 'Class 10-B | Academic Year 2025-26',
    phoneNumber: '+91 91234 56715',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
    sgpa: 8.5,
    cgpa: 8.42,
    percentage: '84.2%',
    grade: 'A2',
    rank: '8th in Class',
    bloodGroup: 'O-',
    parentName: 'Mr. Dillip Nayak',
    parentPhone: '+91 98765 55555',
    busRoute: 'Bus Route 5 (Nayapalli)',
    dueFee: 1500,
    marksOffset: -7,
  },
  {
    userId: 10,
    studentId: 8,
    name: 'Ipsita Swain',
    email: 'ipsita@schoolerp.edu',
    rollNumber: '16',
    registrationNumber: 'SCH-2022-10B-016',
    department: 'Class 10 - Section B',
    batch: 'Class 10-B | Academic Year 2025-26',
    phoneNumber: '+91 91234 56716',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
    sgpa: 9.0,
    cgpa: 8.95,
    percentage: '89.5%',
    grade: 'A1',
    rank: '6th in Class',
    bloodGroup: 'A-',
    parentName: 'Mrs. Namita Swain',
    parentPhone: '+91 98765 66666',
    busRoute: 'Bus Route 3 (North Park)',
    dueFee: 0,
    marksOffset: -2,
  },
];

const SCHOOL_SUBJECTS = [
  { subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentBase: 35, marksBase: 92 },
  { subject: 'Science', type: 'Theory', totalClasses: 36, presentBase: 33, marksBase: 90 },
  { subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentBase: 31, marksBase: 89 },
  { subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentBase: 32, marksBase: 91 },
  { subject: 'Odia', type: 'Theory', totalClasses: 36, presentBase: 33, marksBase: 91 },
];

export const createInitialStore = () => {
  const passwordHash = bcrypt.hashSync('password123', 10);

  const extraUsers = EXTRA_STUDENTS.map((s) => ({
    id: s.userId,
    name: s.name,
    email: s.email,
    password: passwordHash,
    role: 'student',
    avatar: s.avatar,
    phoneNumber: s.phoneNumber,
    isActive: true,
  }));

  const extraStudentRecords = EXTRA_STUDENTS.map((s) => {
    const isSecB = s.department.includes('Section B');
    return {
      id: s.studentId,
      userId: s.userId,
      rollNumber: s.rollNumber,
      registrationNumber: s.registrationNumber,
      course: 'Secondary School (CBSE)',
      department: s.department,
      currentSemester: 10,
      batch: s.batch,
      sgpa: s.sgpa,
      cgpa: s.cgpa,
      percentage: s.percentage,
      grade: s.grade,
      rank: s.rank,
      bloodGroup: s.bloodGroup,
      parentName: s.parentName,
      parentPhone: s.parentPhone,
      busRoute: s.busRoute,
      proctorName: isSecB ? 'Mr. R. K. Mishra' : 'Mrs. Sunita Sharma',
      proctorEmail: isSecB ? 'rk.mishra@schoolerp.edu' : 'sunita.sharma@schoolerp.edu',
      proctorPhone: isSecB ? '+91 98765 22334' : '+91 98765 43210',
      proctorDepartment: isSecB ? 'Senior Mathematics Teacher' : 'Senior Science Teacher',
      proctorCabin: isSecB ? 'Classroom 10-B (2nd Floor)' : 'Classroom 10-A (2nd Floor)',
      totalFee: 45000,
      paidFee: 45000 - s.dueFee,
      dueFee: s.dueFee,
    };
  });

  let nextAttId = 11;
  const extraAttendance = EXTRA_STUDENTS.flatMap((s, idx) =>
    SCHOOL_SUBJECTS.map((sub) => {
      const presentClasses = Math.min(sub.totalClasses, Math.max(25, sub.presentBase - (idx % 3)));
      const absentClasses = sub.totalClasses - presentClasses;
      return {
        id: nextAttId++,
        studentId: s.studentId,
        subject: sub.subject,
        type: sub.type,
        totalClasses: sub.totalClasses,
        presentClasses,
        absentClasses,
        percentage: Number(((presentClasses / sub.totalClasses) * 100).toFixed(2)),
      };
    })
  );

  let nextResId = 11;
  const extraResults = EXTRA_STUDENTS.flatMap((s) =>
    SCHOOL_SUBJECTS.map((sub) => {
      const marks = Math.min(99, Math.max(70, sub.marksBase + s.marksOffset));
      const internalMarks = Math.round(marks * 0.5);
      return {
        id: nextResId++,
        studentId: s.studentId,
        semester: 10,
        subject: sub.subject,
        maxMarks: 100,
        marksObtained: marks,
        grade: marks >= 90 ? 'A1' : marks >= 80 ? 'A2' : 'B1',
        internalMarks,
        externalMarks: marks - internalMarks,
      };
    })
  );

  let nextFeeId = 6;
  const extraFees = EXTRA_STUDENTS.flatMap((s) => {
    const records = [
      {
        id: nextFeeId++,
        studentId: s.studentId,
        purpose: 'Term 1 Tuition & Lab Fee',
        amount: 45000 - s.dueFee,
        date: '12 Apr 2025',
        status: 'Paid',
      },
    ];
    if (s.dueFee > 0) {
      records.push({
        id: nextFeeId++,
        studentId: s.studentId,
        purpose: 'Term 2 Tuition Fee',
        amount: s.dueFee,
        date: '-',
        status: 'Due',
      });
    }
    return records;
  });

  return {
    users: [
      {
        id: 1,
        name: 'Debasish Pradhan',
        email: 'student@schoolerp.edu',
        password: passwordHash,
        role: 'student',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
        phoneNumber: '+91 91234 56789',
        isActive: true,
      },
      {
        id: 2,
        name: 'Rohan Sharma',
        email: 'rohan@schoolerp.edu',
        password: passwordHash,
        role: 'student',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
        phoneNumber: '+91 91234 56700',
        isActive: true,
      },
      {
        id: 3,
        name: 'Mrs. Sunita Sharma',
        email: 'teacher@schoolerp.edu',
        password: passwordHash,
        role: 'teacher',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
        phoneNumber: '+91 98765 43210',
        isActive: true,
      },
      {
        id: 4,
        name: 'Chief Administrator',
        email: 'admin@schoolerp.edu',
        password: passwordHash,
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
        phoneNumber: '+91 90000 11111',
        isActive: true,
      },
      ...extraUsers,
    ],
    students: [
      {
        id: 1,
        userId: 1,
        rollNumber: '18',
        registrationNumber: 'SCH-2022-10A-018',
        course: 'Secondary School (CBSE)',
        department: 'Class 10 - Section A',
        currentSemester: 10,
        batch: 'Class 10-A | Academic Year 2025-26',
        sgpa: 9.2,
        cgpa: 9.18,
        percentage: '91.8%',
        grade: 'A1',
        rank: '3rd in Class',
        bloodGroup: 'O+',
        parentName: 'Mr. Ashok Pradhan',
        parentPhone: '+91 98765 43210',
        busRoute: 'Bus Route 7 (City Center)',
        proctorName: 'Mrs. Sunita Sharma',
        proctorEmail: 'sunita.sharma@schoolerp.edu',
        proctorPhone: '+91 98765 43210',
        proctorDepartment: 'Senior Science Teacher',
        proctorCabin: 'Classroom 10-A (2nd Floor)',
        totalFee: 45000,
        paidFee: 41500,
        dueFee: 3500,
      },
      {
        id: 2,
        userId: 2,
        rollNumber: '22CSE088',
        registrationNumber: 'REG-2022-CSE-088',
        course: 'Secondary School (CBSE)',
        department: 'Class 10 - Section B',
        currentSemester: 10,
        batch: 'Class 10-B | Academic Year 2025-26',
        sgpa: 8.6,
        cgpa: 8.55,
        percentage: '85.5%',
        grade: 'A2',
        rank: '7th in Class',
        bloodGroup: 'B+',
        parentName: 'Mr. Rajesh Sharma',
        parentPhone: '+91 98765 11223',
        busRoute: 'Bus Route 3 (North Park)',
        proctorName: 'Mr. R. K. Mishra',
        proctorEmail: 'rk.mishra@schoolerp.edu',
        proctorPhone: '+91 98765 22334',
        proctorDepartment: 'Senior Mathematics Teacher',
        proctorCabin: 'Classroom 10-B (2nd Floor)',
        totalFee: 45000,
        paidFee: 45000,
        dueFee: 0,
      },
      ...extraStudentRecords,
    ],
    faculty: [
      {
        id: 1,
        userId: 3,
        employeeId: 'TCH-2020-014',
        department: 'Secondary Wing (Classes 9 & 10)',
        designation: 'Senior Science Teacher & Class 10-A Teacher',
        qualification: 'M.Sc., B.Ed.',
        assignedSubjects: [
          { subjectName: 'Mathematics', subjectCode: 'MAT10', semester: 10, type: 'Theory' },
          { subjectName: 'Science', subjectCode: 'SCI10', semester: 10, type: 'Theory' },
          { subjectName: 'Chemistry', subjectCode: 'CHE10', semester: 10, type: 'Lab' },
          { subjectName: 'General Knowledge (GK)', subjectCode: 'GK10', semester: 10, type: 'Theory' },
          { subjectName: 'Odia', subjectCode: 'ODI10', semester: 10, type: 'Theory' },
        ],
      },
    ],
    attendance: [
      { id: 1, studentId: 1, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 36, absentClasses: 2, percentage: 94.74 },
      { id: 2, studentId: 1, subject: 'Science', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
      { id: 3, studentId: 1, subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentClasses: 31, absentClasses: 3, percentage: 91.18 },
      { id: 4, studentId: 1, subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentClasses: 32, absentClasses: 4, percentage: 88.89 },
      { id: 5, studentId: 1, subject: 'Odia', type: 'Theory', totalClasses: 36, presentClasses: 33, absentClasses: 3, percentage: 91.67 },
      { id: 6, studentId: 2, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 30, absentClasses: 8, percentage: 78.95 },
      { id: 7, studentId: 2, subject: 'Science', type: 'Theory', totalClasses: 36, presentClasses: 31, absentClasses: 5, percentage: 86.11 },
      { id: 8, studentId: 2, subject: 'Chemistry', type: 'Lab', totalClasses: 34, presentClasses: 29, absentClasses: 5, percentage: 85.29 },
      { id: 9, studentId: 2, subject: 'General Knowledge (GK)', type: 'Theory', totalClasses: 36, presentClasses: 31, absentClasses: 5, percentage: 86.11 },
      { id: 10, studentId: 2, subject: 'Odia', type: 'Theory', totalClasses: 36, presentClasses: 32, absentClasses: 4, percentage: 88.89 },
      ...extraAttendance,
    ],
    timetable: [
      { id: 1, day: 'Monday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 2, day: 'Monday', periodNumber: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { id: 3, day: 'Monday', periodNumber: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Lab', semester: 10 },
      { id: 4, day: 'Monday', periodNumber: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Theory', semester: 10 },
      { id: 5, day: 'Monday', periodNumber: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '12:15 PM', endTime: '01:00 PM', type: 'Theory', semester: 10 },
      { id: 6, day: 'Tuesday', periodNumber: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 7, day: 'Tuesday', periodNumber: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { id: 8, day: 'Tuesday', periodNumber: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory', semester: 10 },
      { id: 9, day: 'Tuesday', periodNumber: 4, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Lab', semester: 10 },
      { id: 10, day: 'Wednesday', periodNumber: 1, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 11, day: 'Wednesday', periodNumber: 2, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Lab', semester: 10 },
      { id: 12, day: 'Wednesday', periodNumber: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory', semester: 10 },
      { id: 13, day: 'Thursday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 14, day: 'Thursday', periodNumber: 2, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { id: 15, day: 'Friday', periodNumber: 1, subject: 'Chemistry Practical', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', startTime: '08:30 AM', endTime: '10:00 AM', type: 'Lab', semester: 10 },
      { id: 16, day: 'Friday', periodNumber: 2, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory', semester: 10 },
    ],
    results: [
      { id: 1, studentId: 1, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1', internalMarks: 49, externalMarks: 46 },
      { id: 2, studentId: 1, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 92, grade: 'A1', internalMarks: 47, externalMarks: 45 },
      { id: 3, studentId: 1, semester: 10, subject: 'Chemistry', maxMarks: 100, marksObtained: 90, grade: 'A1', internalMarks: 46, externalMarks: 44 },
      { id: 4, studentId: 1, semester: 10, subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 94, grade: 'A1', internalMarks: 48, externalMarks: 46 },
      { id: 5, studentId: 1, semester: 10, subject: 'Odia', maxMarks: 100, marksObtained: 91, grade: 'A1', internalMarks: 48, externalMarks: 43 },
      { id: 6, studentId: 2, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 84, grade: 'A2', internalMarks: 42, externalMarks: 42 },
      { id: 7, studentId: 2, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 87, grade: 'A2', internalMarks: 44, externalMarks: 43 },
      { id: 8, studentId: 2, semester: 10, subject: 'Chemistry', maxMarks: 100, marksObtained: 85, grade: 'A2', internalMarks: 43, externalMarks: 42 },
      { id: 9, studentId: 2, semester: 10, subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 88, grade: 'A2', internalMarks: 45, externalMarks: 43 },
      { id: 10, studentId: 2, semester: 10, subject: 'Odia', maxMarks: 100, marksObtained: 89, grade: 'A2', internalMarks: 45, externalMarks: 44 },
      ...extraResults,
    ],
    fees: [
      { id: 1, studentId: 1, purpose: 'Term 1 Tuition Fee', amount: 18000, date: '10 Apr 2025', status: 'Paid' },
      { id: 2, studentId: 1, purpose: 'School Transport / Bus Fee', amount: 15000, date: '15 Apr 2025', status: 'Paid' },
      { id: 3, studentId: 1, purpose: 'Annual Activity & Lab Fee', amount: 8500, date: '10 Jul 2025', status: 'Paid' },
      { id: 4, studentId: 1, purpose: 'Term 2 Tuition Fee', amount: 3500, date: '-', status: 'Due' },
      { id: 5, studentId: 2, purpose: 'Annual Consolidated Fee', amount: 45000, date: '12 Apr 2025', status: 'Paid' },
      ...extraFees,
    ],
    complaints: [
      {
        id: 1,
        _id: '1',
        ticketId: '#REQ-104',
        studentId: 1,
        category: 'Leave Application',
        title: 'Medical Leave for 2 days',
        description: 'Absent on Monday & Tuesday due to viral fever. Doctor prescription attached.',
        priority: 'Medium',
        status: 'Under Review',
        adminResponse: '',
        createdAt: '2026-02-10',
      },
      {
        id: 2,
        _id: '2',
        ticketId: '#REQ-089',
        studentId: 1,
        category: 'Transport / Bus',
        title: 'Bus Route 7 Stop Query',
        description: 'Requesting temporary stop change to City Center Gate 2 during road construction.',
        priority: 'Low',
        status: 'Resolved',
        adminResponse: 'Approved by Transport Office.',
        createdAt: '2026-01-28',
      },
      {
        id: 3,
        _id: '3',
        ticketId: '#REQ-201',
        studentId: 2,
        category: 'Attendance Issue',
        title: 'Lab attendance verification',
        description: 'Science lab attendance on Friday needs review.',
        priority: 'High',
        status: 'Submitted',
        adminResponse: '',
        createdAt: '2026-02-14',
      },
    ],
    notices: [
      {
        id: 1,
        title: 'Term 2 Final Examination Schedule Announced',
        category: 'Examination',
        date: '12 May 2026',
        content: 'Term 2 Final Examinations will commence from 16th Feb 2026. Students are requested to check the schedule tab.',
        isImportant: true,
        postedBy: 'Controller of Examinations',
      },
      {
        id: 2,
        title: 'Parent-Teacher Meeting (PTM) Notice',
        category: 'Events',
        date: '08 May 2026',
        content: 'Monthly PTM for Class 10 is scheduled this Saturday at 10:00 AM in respective classrooms.',
        isImportant: true,
        postedBy: 'Principal Office',
      },
      {
        id: 3,
        title: 'School Fee Payment Deadline Reminder',
        category: 'Fees',
        date: '02 May 2026',
        content: 'Last date to clear Term 2 tuition dues without late penalty is 30th April 2026.',
        isImportant: false,
        postedBy: 'Finance & Accounts Section',
      },
    ],
  };
};

export const ensureLocalStore = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, 'utf8');
  return JSON.parse(raw);
};

export const readLocalStore = () => ensureLocalStore();

export const writeLocalStore = (data) => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
};
