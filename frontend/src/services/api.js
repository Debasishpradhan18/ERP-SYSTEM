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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem('campus_erp_token');
      localStorage.removeItem('campus_erp_user');
    }
    return Promise.reject(error);
  }
);

// Fallback Mock Data matching reference screenshots (Tailored for School ERP)
export const mockStudentData = {
  student: {
    name: 'Debasish Pradhan',
    email: 'student@schoolerp.edu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    rollNumber: '18',
    admissionNumber: 'SCH-2022-10A-018',
    department: 'Class 10 - Section A',
    batch: 'Class 10-A | Academic Year 2025-26',
    course: 'Secondary School (CBSE)',
    currentSemester: 10,
    classGrade: 'Class 10 - A',
    bloodGroup: 'O+',
    parentName: 'Mr. Ashok Pradhan',
    parentPhone: '+91 98765 43210',
    busRoute: 'Bus Route 7 (City Center)',
    sgpa: 9.2,
    cgpa: 9.18,
    percentage: '91.8%',
    grade: 'A1',
    rank: '3rd in Class',
    proctor: {
      name: 'Mrs. Sunita Sharma',
      phone: '+91 98765 43210',
      email: 'sunita.sharma@schoolerp.edu',
      department: 'Senior Science Teacher',
      cabin: 'Classroom 10-A (2nd Floor)',
    },
  },
  cards: {
    attendance: { title: 'Attendance', percentage: '91.67%', color: '#079BB5' },
    examination: { title: 'Report Card', percentage: '91.8%', grade: 'A1', rank: '3rd', color: '#16A34A' },
    proctor: { title: 'Class Teacher', name: 'Mrs. Sunita Sharma', phone: '+91 98765 43210', color: '#475569' },
    dueAmount: { title: 'Due Amount', dueAmount: 3500, color: '#DC3545' },
    timetable: { title: 'Timetable', todayTotal: 6, color: '#7C3AED' },
    raiseProblem: { title: 'Raise a Problem', activeTickets: 1, color: '#EA8000' },
  },
  attendanceOverview: {
    theory: 94,
    lab: 88,
    total: 92,
  },
  todayTimetable: [
    { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 AM - 09:15 AM', type: 'Period 1' },
    { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 AM - 10:00 AM', type: 'Period 2' },
    { id: 3, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '10:15 AM - 11:00 AM', type: 'Period 3' },
    { id: 4, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 AM - 11:45 AM', type: 'Period 4' },
    { id: 5, subject: 'Computer Science', faculty: 'Mr. S. Das', room: 'IT Lab', time: '12:15 PM - 01:00 PM', type: 'Period 5' },
    { id: 6, subject: 'Hindi', faculty: 'Mrs. Rekha Verma', room: 'Class 10-A', time: '01:00 PM - 01:45 PM', type: 'Period 6' },
  ],
};

export const mockAttendanceData = {
  summary: {
    totalClasses: 180,
    presentClasses: 165,
    absentClasses: 15,
    overallPercentage: '91.67%',
  },
  records: [
    { id: 1, subject: 'Mathematics', type: 'Core', total: 38, present: 36, absent: 2, percentage: '94.74%', status: 'Safe' },
    { id: 2, subject: 'Science & Lab', type: 'Core', total: 38, present: 35, absent: 3, percentage: '92.11%', status: 'Safe' },
    { id: 3, subject: 'English', type: 'Language', total: 34, present: 32, absent: 2, percentage: '94.12%', status: 'Safe' },
    { id: 4, subject: 'Social Science', type: 'Core', total: 36, present: 31, absent: 5, percentage: '86.11%', status: 'Safe' },
    { id: 5, subject: 'Computer Science', type: 'Practical', total: 34, present: 31, absent: 3, percentage: '91.18%', status: 'Safe' },
  ],
};

export const mockExaminationData = {
  currentSemester: 'Term 2 Final Assessment',
  sgpa: 9.2,
  cgpa: 9.18,
  percentage: '91.8%',
  grade: 'A1',
  rank: '3rd in Class',
  results: [
    { id: 1, subject: 'Mathematics', maxMarks: 100, marksObtained: 95, grade: 'A1' },
    { id: 2, subject: 'Science', maxMarks: 100, marksObtained: 91, grade: 'A1' },
    { id: 3, subject: 'English', maxMarks: 100, marksObtained: 88, grade: 'A2' },
    { id: 4, subject: 'Social Science', maxMarks: 100, marksObtained: 92, grade: 'A1' },
    { id: 5, subject: 'Computer Science', maxMarks: 100, marksObtained: 96, grade: 'A1' },
    { id: 6, subject: 'Hindi', maxMarks: 100, marksObtained: 89, grade: 'A2' },
  ],
  schedule: [
    { id: 1, subject: 'Mathematics', date: '16 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 2, subject: 'Science', date: '19 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 3, subject: 'English', date: '22 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 4, subject: 'Social Science', date: '25 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
    { id: 5, subject: 'Computer Science', date: '28 Feb 2026', time: '09:00 AM - 12:00 PM', room: 'IT Lab' },
  ],
  internalMarks: [
    { id: 1, subject: 'Mathematics', test1: 19, test2: 20, assignment: 10, total: '49 / 50' },
    { id: 2, subject: 'Science', test1: 18, test2: 19, assignment: 10, total: '47 / 50' },
    { id: 3, subject: 'English', test1: 17, test2: 18, assignment: 9, total: '44 / 50' },
    { id: 4, subject: 'Social Science', test1: 18, test2: 19, assignment: 9, total: '46 / 50' },
    { id: 5, subject: 'Computer Science', test1: 20, test2: 20, assignment: 10, total: '50 / 50' },
  ],
};

export const mockTimetableData = {
  today: [
    { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
    { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
    { id: 3, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '10:15 - 11:00' },
    { id: 4, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
    { id: 5, subject: 'Computer Science', faculty: 'Mr. S. Das', room: 'IT Lab', time: '12:15 - 01:00' },
    { id: 6, subject: 'Hindi', faculty: 'Mrs. Rekha Verma', room: 'Class 10-A', time: '01:00 - 01:45' },
  ],
  weekly: [
    { day: 'Monday', classes: [
      { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
      { id: 3, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Computer Science', faculty: 'Mr. S. Das', room: 'IT Lab', time: '12:15 - 01:00' },
    ]},
    { day: 'Tuesday', classes: [
      { id: 1, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '08:30 - 09:15' },
      { id: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '09:15 - 10:00' },
      { id: 3, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Hindi', faculty: 'Mrs. Rekha Verma', room: 'Class 10-A', time: '12:15 - 01:00' },
    ]},
    { day: 'Wednesday', classes: [
      { id: 1, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '09:15 - 10:00' },
      { id: 3, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'Computer Science', faculty: 'Mr. S. Das', room: 'IT Lab', time: '11:00 - 11:45' },
      { id: 5, subject: 'Physical Education / Games', faculty: 'Coach R. Singh', room: 'Ground', time: '12:15 - 01:00' },
    ]},
    { day: 'Thursday', classes: [
      { id: 1, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '08:30 - 09:15' },
      { id: 2, subject: 'Science', faculty: 'Mrs. Sunita Sharma', room: 'Science Lab', time: '09:15 - 10:00' },
      { id: 3, subject: 'Hindi', faculty: 'Mrs. Rekha Verma', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 4, subject: 'English', faculty: 'Ms. Ananya Sen', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 5, subject: 'Library / Reading', faculty: 'Mrs. P. Joshi', room: 'Library', time: '12:15 - 01:00' },
    ]},
    { day: 'Friday', classes: [
      { id: 1, subject: 'Science Practical', faculty: 'Mrs. Sunita Sharma', room: 'Physics Lab', time: '08:30 - 10:00' },
      { id: 2, subject: 'Mathematics', faculty: 'Mr. R. K. Mishra', room: 'Class 10-A', time: '10:15 - 11:00' },
      { id: 3, subject: 'Social Science', faculty: 'Mr. P. K. Sahoo', room: 'Class 10-A', time: '11:00 - 11:45' },
      { id: 4, subject: 'Art & Craft', faculty: 'Mr. D. Roy', room: 'Art Room', time: '12:15 - 01:00' },
    ]},
  ],
};

export const mockFeeData = {
  totalFee: 45000,
  paidAmount: 41500,
  dueAmount: 3500,
  history: [
    { id: 1, purpose: 'Term 1 Tuition Fee', amount: 18000, date: '10 Apr 2025', status: 'Paid' },
    { id: 2, purpose: 'School Transport / Bus Fee', amount: 15000, date: '15 Apr 2025', status: 'Paid' },
    { id: 3, purpose: 'Annual Activity & Lab Fee', amount: 8500, date: '10 Jul 2025', status: 'Paid' },
    { id: 4, purpose: 'Term 2 Tuition Fee', amount: 3500, date: '-', status: 'Due' },
  ],
};

export const mockComplaintsData = [
  {
    _id: '1',
    ticketId: '#REQ-104',
    category: 'Leave Application',
    title: 'Medical Leave for 2 days',
    description: 'Debasish was absent on Monday & Tuesday due to viral fever. Doctor prescription attached.',
    priority: 'Medium',
    status: 'Approved',
    createdAt: '2026-02-10',
  },
  {
    _id: '2',
    ticketId: '#REQ-089',
    category: 'Transport / Bus',
    title: 'Bus Route 7 Stop Query',
    description: 'Requesting temporary stop change to City Center Gate 2 during road construction.',
    priority: 'Low',
    status: 'Resolved',
    createdAt: '2026-01-28',
  },
  {
    _id: '3',
    ticketId: '#REQ-067',
    category: 'Fee Receipt',
    title: 'Term 1 Fee Receipt Request',
    description: 'Need duplicate fee receipt copy for income tax submission.',
    priority: 'Medium',
    status: 'Resolved',
    createdAt: '2026-01-15',
  },
];

export const mockAdminStats = {
  stats: {
    totalStudents: '1,450',
    totalFaculty: '74',
    totalDepartments: '12',
    openComplaints: '8',
  },
  attendanceSummary: {
    present: 92,
    absent: 8,
  },
  complaintsOverview: [
    { name: 'Pending', count: 3, fill: '#EAB308' },
    { name: 'In Progress', count: 5, fill: '#3B82F6' },
    { name: 'Resolved', count: 38, fill: '#16A34A' },
    { name: 'Approved', count: 12, fill: '#10B981' },
  ],
};

export default api;
