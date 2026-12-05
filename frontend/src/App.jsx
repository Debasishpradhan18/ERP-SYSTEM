import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import DirectLogin from './pages/auth/DirectLogin';
import { ProtectedRoute, PublicOnlyRoute } from './components/auth/ProtectedRoute';

import StudentLayout from './layouts/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import AttendanceDetails from './pages/student/AttendanceDetails';
import ExaminationResults from './pages/student/ExaminationResults';
import ClassTimetable from './pages/student/ClassTimetable';
import DueAmount from './pages/student/DueAmount';
import RaiseProblem from './pages/student/RaiseProblem';
import StudentProfile from './pages/student/StudentProfile';
import Assignments from './pages/student/Assignments';
import NoticeBoard from './pages/common/NoticeBoard';
import AdminDashboard from './pages/admin/AdminDashboard';
import FacultyDashboard from './pages/faculty/FacultyDashboard';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'rgba(15, 19, 32, 0.85)',
            backdropFilter: 'blur(16px)',
            color: '#f8fafc',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '14px',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
          },
        }}
      />
      <Routes>
        {/* Single Common Login Page */}
        <Route
          path="/"
          element={
            <PublicOnlyRoute>
              <DirectLogin />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <DirectLogin />
            </PublicOnlyRoute>
          }
        />

        {/* Student Portal Routes (Student Role Only) */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="attendance" element={<AttendanceDetails />} />
            <Route path="examination" element={<ExaminationResults />} />
            <Route path="timetable" element={<ClassTimetable />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="fees" element={<DueAmount />} />
            <Route path="complaints" element={<RaiseProblem />} />
            <Route path="notices" element={<NoticeBoard />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>
        </Route>

        {/* Teacher Portal Routes (Teacher Role Only) */}
        <Route element={<ProtectedRoute allowedRoles={['teacher']} />}>
          <Route path="/teacher" element={<StudentLayout />}>
            <Route index element={<Navigate to="/teacher/dashboard" replace />} />
            <Route path="dashboard" element={<FacultyDashboard />} />
            <Route path="notices" element={<NoticeBoard />} />
          </Route>
          <Route path="/faculty/*" element={<Navigate to="/teacher/dashboard" replace />} />
        </Route>

        {/* Admin Portal Routes (Admin Role Only) */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<StudentLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="students" element={<AdminDashboard />} />
            <Route path="complaints" element={<RaiseProblem />} />
            <Route path="notices" element={<NoticeBoard />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
