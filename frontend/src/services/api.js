import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('campus_erp_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Fallback Mock Data matching modern School ERP specifications
export const mockStudentData = {
  student: {
    name: 'Debasish Pradhan',
    email: 'student@schoolerp.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    rollNumber: '14',
    admissionNumber: 'SCH-2022-088',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Session 2025–26',
    course: 'Secondary School (High School)',
    currentSemester: 10,
    sgpa: 9.14,
    cgpa: 9.14,
    overallPercentage: '91.4%',
    overallGrade: 'A1',
    classRank: 'Rank 3 in Class 10-A',
    proctor: {
      name: 'Mrs. Sunita Sharma',
      phone: '+91 98765 43210',
      email: 'sunita.sharma@schoolerp.edu',
      cabin: 'Class 10-A / Staff Room 2',
      department: 'Mathematics & Senior Class Teacher',
    },
    parent: {
      fatherName: 'Mr. Ramesh Pradhan',
      motherName: 'Mrs. Geeta Pradhan',
      contact: '+91 98765 00000',
      address: 'Plot 42, Green Avenue, Bhubaneswar',
    },
  },
  cards: {
    attendance: { title: 'Attendance', percentage: '91.25%', status: 'Regular', color: '#079BB5' },
    examination: { title: 'Report Card', percentage: '91.4%', grade: 'Grade A1', color: '#16A34A' },
    proctor: { title: 'Class Teacher', name: 'Mrs. Sunita Sharma', phone: '+91 98765 43210', color: '#64748B' },
    dueAmount: { title: 'School Fees', dueAmount: 5000, totalFee: 45000, paidFee: 40000, color: '#DC3545' },
    timetable: { title: 'Daily Timetable', todayTotal: 6, color: '#7C3AED' },
    raiseProblem: { title: 'Teacher Query', activeTickets: 1, color: '#EA8000' },
  },
  attendanceOverview: {
    theory: 92,
    lab: 90,
    total: 91,
  },
  todayTimetable: [
    { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 AM - 09:15 AM', type: 'Period 1' },
    { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 AM - 10:00 AM', type: 'Period 2' },
    { id: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '10:15 AM - 11:00 AM', type: 'Period 3' },
    { id: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 AM - 11:45 AM', type: 'Period 4' },
    { id: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '12:15 PM - 01:00 PM', type: 'Period 5' },
    { id: 6, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '01:00 PM - 01:45 PM', type: 'Period 6' },
  ],
};

export const mockAttendanceData = {
  summary: {
    totalClasses: 160,
    presentClasses: 146,
    absentClasses: 14,
    overallPercentage: '91.25%',
  },
  records: [
    { id: 1, subject: 'Mathematics', type: 'Theory', total: 38, present: 36, absent: 2, percentage: '94.74%', status: 'Safe' },
    { id: 2, subject: 'Science', type: 'Theory', total: 36, present: 33, absent: 3, percentage: '91.67%', status: 'Safe' },
    { id: 3, subject: 'Chemistry', type: 'Lab', total: 34, present: 31, absent: 3, percentage: '91.18%', status: 'Safe' },
    { id: 4, subject: 'General Knowledge (GK)', type: 'Theory', total: 36, present: 32, absent: 4, percentage: '88.89%', status: 'Safe' },
    { id: 5, subject: 'Odia', type: 'Theory', total: 36, present: 33, absent: 3, percentage: '91.67%', status: 'Safe' },
  ],
};

export const mockExaminationData = {
  currentSemester: 'Class 10 (Term 1 - Half Yearly)',
  sgpa: '91.4%',
  cgpa: 'A1 Grade',
  rank: 'Rank 3 in Class 10-A',
  results: [
    { id: 1, subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1' },
    { id: 2, subject: 'Science', maxMarks: 100, marksObtained: 92, grade: 'A1' },
    { id: 3, subject: 'Chemistry', maxMarks: 100, marksObtained: 90, grade: 'A1' },
    { id: 4, subject: 'General Knowledge (GK)', maxMarks: 100, marksObtained: 94, grade: 'A1' },
    { id: 5, subject: 'Odia', maxMarks: 100, marksObtained: 91, grade: 'A1' },
    { id: 6, subject: 'English', maxMarks: 100, marksObtained: 89, grade: 'A2' },
  ],
  schedule: [
    { id: 1, subject: 'Mathematics', date: '16 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 2, subject: 'Science', date: '19 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 3, subject: 'Chemistry', date: '22 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Chemistry Lab' },
    { id: 4, subject: 'General Knowledge (GK)', date: '25 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 5, subject: 'Odia', date: '28 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
  ],
  internalMarks: [
    { id: 1, subject: 'Mathematics', test1: 19, test2: 20, assignment: 10, total: '49 / 50' },
    { id: 2, subject: 'Science', test1: 18, test2: 19, assignment: 10, total: '47 / 50' },
    { id: 3, subject: 'Chemistry', test1: 18, test2: 19, assignment: 9, total: '46 / 50' },
    { id: 4, subject: 'General Knowledge (GK)', test1: 19, test2: 19, assignment: 10, total: '48 / 50' },
    { id: 5, subject: 'Odia', test1: 18, test2: 20, assignment: 10, total: '48 / 50' },
  ],
};

export const mockTimetableData = {
  today: [
    { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
    { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
    { id: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '10:15 - 11:00' },
    { id: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
    { id: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '12:15 - 01:00' },
    { id: 6, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '01:00 - 01:45' },
  ],
  weekly: [
    { day: 'Monday', classes: [
      { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
      { id: 3, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '10:15 - 11:00' },
      { id: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '12:15 - 01:00' },
    ]},
    { day: 'Tuesday', classes: [
      { id: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '08:30 - 09:15' },
      { id: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '09:15 - 10:00' },
      { id: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '11:00 - 11:45' },
      { id: 5, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '12:15 - 01:00' },
    ]},
    { day: 'Wednesday', classes: [
      { id: 1, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'Chemistry', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '09:15 - 10:00' },
      { id: 3, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Physical Education / Games', faculty: 'Coach R. Singh', room: 'Ground', time: '12:15 - 01:00' },
    ]},
    { day: 'Thursday', classes: [
      { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
      { id: 3, subject: 'Odia', faculty: 'Mrs. Sasmita Panda', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Library / Reading', faculty: 'Mrs. P. Joshi', room: 'Library', time: '12:15 - 01:00' },
    ]},
    { day: 'Friday', classes: [
      { id: 1, subject: 'Chemistry Practical', faculty: 'Dr. S. Mohanty', room: 'Chemistry Lab', time: '08:30 - 10:00' },
      { id: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 3, subject: 'General Knowledge (GK)', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 4, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Class 10-A', time: '12:15 - 01:00' },
    ]},
  ],
};

export const mockFeeData = {
  totalFee: 45000,
  paidAmount: 40000,
  dueAmount: 5000,
  history: [
    { id: 1, purpose: 'Term 1 Tuition Fee', amount: 25000, date: '10 Apr 2025', status: 'Paid' },
    { id: 2, purpose: 'School Bus & Transport Fee', amount: 15000, date: '15 Apr 2025', status: 'Paid' },
    { id: 3, purpose: 'Term 2 Tuition Fee', amount: 5000, date: '-', status: 'Due' },
  ],
};

export const mockComplaintsData = [
  {
    _id: '1',
    ticketId: '#QRY1604',
    category: 'Attendance Query',
    title: 'Medical leave attendance update',
    description: 'Submitted medical leave certificate for two days absence. Requesting teacher to update record.',
    priority: 'Medium',
    status: 'Under Review',
    createdAt: '2025-02-10',
  },
  {
    _id: '2',
    ticketId: '#QRY1307',
    category: 'School Bus / Transport',
    title: 'Bus Route 12 morning timing',
    description: 'School bus arrived 15 minutes late at North Gate stop.',
    priority: 'Low',
    status: 'Resolved',
    createdAt: '2025-01-28',
  },
  {
    _id: '3',
    ticketId: '#QRY0983',
    category: 'Fee Query',
    title: 'Term 1 Fee Receipt download',
    description: 'Request for official stamped receipt of Term 1 fee for tax submission.',
    priority: 'High',
    status: 'Resolved',
    createdAt: '2025-01-15',
  },
];

export const mockAdminStats = {
  stats: {
    totalStudents: '1,420',
    totalFaculty: '74 Teachers',
    totalDepartments: '24 Class Sections',
    openComplaints: '8 Queries',
  },
  attendanceSummary: {
    present: 91,
    absent: 9,
  },
  complaintsOverview: [
    { name: 'Pending', count: 3, fill: '#EAB308' },
    { name: 'In Progress', count: 5, fill: '#3B82F6' },
    { name: 'Resolved', count: 34, fill: '#16A34A' },
    { name: 'Closed', count: 2, fill: '#DC3545' },
  ],
};

export default api;
