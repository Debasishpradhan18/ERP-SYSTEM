import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'erp_store.json');

const createInitialStore = () => {
  const passwordHash = bcrypt.hashSync('password123', 10);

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
          { subjectName: 'Science & Lab', subjectCode: 'SCI10', semester: 10, type: 'Theory' },
          { subjectName: 'Physics Practical', subjectCode: 'SCI10L', semester: 10, type: 'Lab' },
          { subjectName: 'Mathematics', subjectCode: 'MAT10', semester: 10, type: 'Theory' },
        ],
      },
    ],
    attendance: [
      { id: 1, studentId: 1, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 36, absentClasses: 2, percentage: 94.74 },
      { id: 2, studentId: 1, subject: 'Science & Lab', type: 'Lab', totalClasses: 38, presentClasses: 35, absentClasses: 3, percentage: 92.11 },
      { id: 3, studentId: 1, subject: 'English', type: 'Theory', totalClasses: 34, presentClasses: 32, absentClasses: 2, percentage: 94.12 },
      { id: 4, studentId: 1, subject: 'Social Science', type: 'Theory', totalClasses: 36, presentClasses: 31, absentClasses: 5, percentage: 86.11 },
      { id: 5, studentId: 1, subject: 'Computer Science', type: 'Lab', totalClasses: 34, presentClasses: 31, absentClasses: 3, percentage: 91.18 },
      { id: 6, studentId: 2, subject: 'Mathematics', type: 'Theory', totalClasses: 38, presentClasses: 30, absentClasses: 8, percentage: 78.95 },
      { id: 7, studentId: 2, subject: 'Science & Lab', type: 'Lab', totalClasses: 38, presentClasses: 32, absentClasses: 6, percentage: 84.21 },
    ],
    timetable: [
      { id: 1, day: 'Monday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 2, day: 'Monday', periodNumber: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Lab', semester: 10 },
      { id: 3, day: 'Monday', periodNumber: 3, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', startTime: '10:15 AM', endTime: '11:00 AM', type: 'Theory', semester: 10 },
      { id: 4, day: 'Monday', periodNumber: 4, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', startTime: '11:00 AM', endTime: '11:45 AM', type: 'Theory', semester: 10 },
      { id: 5, day: 'Monday', periodNumber: 5, subject: 'Computer Science', faculty: 'Mr. S. Das', room: 'IT Lab', startTime: '12:15 PM', endTime: '01:00 PM', type: 'Lab', semester: 10 },
      { id: 6, day: 'Tuesday', periodNumber: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Lab', semester: 10 },
      { id: 7, day: 'Tuesday', periodNumber: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '09:15 AM', endTime: '10:00 AM', type: 'Theory', semester: 10 },
      { id: 8, day: 'Wednesday', periodNumber: 1, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 9, day: 'Thursday', periodNumber: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', startTime: '08:30 AM', endTime: '09:15 AM', type: 'Theory', semester: 10 },
      { id: 10, day: 'Friday', periodNumber: 1, subject: 'Science Practical', faculty: 'Mrs. Sunita Sharma', room: 'Physics Lab', startTime: '08:30 AM', endTime: '10:00 AM', type: 'Lab', semester: 10 },
    ],
    results: [
      { id: 1, studentId: 1, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1', internalMarks: 49, externalMarks: 46 },
      { id: 2, studentId: 1, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 91, grade: 'A1', internalMarks: 47, externalMarks: 44 },
      { id: 3, studentId: 1, semester: 10, subject: 'English', maxMarks: 100, marksObtained: 88, grade: 'A2', internalMarks: 44, externalMarks: 44 },
      { id: 4, studentId: 1, semester: 10, subject: 'Social Science', maxMarks: 100, marksObtained: 92, grade: 'A1', internalMarks: 46, externalMarks: 46 },
      { id: 5, studentId: 1, semester: 10, subject: 'Computer Science', maxMarks: 100, marksObtained: 96, grade: 'A1', internalMarks: 50, externalMarks: 46 },
      { id: 6, studentId: 2, semester: 10, subject: 'Mathematics', maxMarks: 100, marksObtained: 84, grade: 'A2', internalMarks: 42, externalMarks: 42 },
      { id: 7, studentId: 2, semester: 10, subject: 'Science', maxMarks: 100, marksObtained: 87, grade: 'A2', internalMarks: 44, externalMarks: 43 },
    ],
    fees: [
      { id: 1, studentId: 1, purpose: 'Term 1 Tuition Fee', amount: 18000, date: '10 Apr 2025', status: 'Paid' },
      { id: 2, studentId: 1, purpose: 'School Transport / Bus Fee', amount: 15000, date: '15 Apr 2025', status: 'Paid' },
      { id: 3, studentId: 1, purpose: 'Annual Activity & Lab Fee', amount: 8500, date: '10 Jul 2025', status: 'Paid' },
      { id: 4, studentId: 1, purpose: 'Term 2 Tuition Fee', amount: 3500, date: '-', status: 'Due' },
      { id: 5, studentId: 2, purpose: 'Annual Consolidated Fee', amount: 45000, date: '12 Apr 2025', status: 'Paid' },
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
