-- ========================================================
-- SCHOOL ERP – MYSQL WORKBENCH DATABASE SCHEMA & SEED
-- ========================================================

CREATE DATABASE IF NOT EXISTS `campus_erp`;
USE `campus_erp`;

-- 1. Users Table
DROP TABLE IF EXISTS `complaints`;
DROP TABLE IF EXISTS `fees`;
DROP TABLE IF EXISTS `results`;
DROP TABLE IF EXISTS `attendance`;
DROP TABLE IF EXISTS `timetable`;
DROP TABLE IF EXISTS `notices`;
DROP TABLE IF EXISTS `students`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('student', 'teacher', 'faculty', 'admin') DEFAULT 'student',
  `avatar` TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  `phoneNumber` VARCHAR(20) DEFAULT '',
  `isActive` TINYINT(1) DEFAULT 1,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Students Table
CREATE TABLE `students` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT UNIQUE NOT NULL,
  `rollNumber` VARCHAR(50) UNIQUE NOT NULL,
  `registrationNumber` VARCHAR(50) UNIQUE NOT NULL,
  `course` VARCHAR(50) DEFAULT 'Secondary School (CBSE)',
  `department` VARCHAR(100) DEFAULT 'Class 10 - Section A',
  `currentSemester` INT DEFAULT 10,
  `batch` VARCHAR(50) DEFAULT 'Class 10-A | Academic Year 2025-26',
  `sgpa` DECIMAL(4,2) DEFAULT 9.20,
  `cgpa` DECIMAL(4,2) DEFAULT 9.18,
  `proctorName` VARCHAR(100) DEFAULT 'Mrs. Sunita Sharma',
  `proctorEmail` VARCHAR(100) DEFAULT 'sunita.sharma@schoolerp.edu',
  `proctorPhone` VARCHAR(20) DEFAULT '+91 98765 43210',
  `proctorDepartment` VARCHAR(100) DEFAULT 'Senior Science Teacher',
  `proctorCabin` VARCHAR(50) DEFAULT 'Classroom 10-A (2nd Floor)',
  `totalFee` DECIMAL(10,2) DEFAULT 45000.00,
  `paidFee` DECIMAL(10,2) DEFAULT 41500.00,
  `dueFee` DECIMAL(10,2) DEFAULT 3500.00,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

-- 3. Attendance Table
CREATE TABLE `attendance` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `studentId` INT NOT NULL,
  `subject` VARCHAR(100) NOT NULL,
  `subjectCode` VARCHAR(20) DEFAULT '',
  `type` ENUM('Theory', 'Lab') DEFAULT 'Theory',
  `totalClasses` INT DEFAULT 0,
  `presentClasses` INT DEFAULT 0,
  `absentClasses` INT DEFAULT 0,
  `percentage` DECIMAL(5,2) DEFAULT 0.00,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE CASCADE
);

-- 4. Class Timetable Table
CREATE TABLE `timetable` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `day` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday') NOT NULL,
  `periodNumber` INT NOT NULL,
  `subject` VARCHAR(100) NOT NULL,
  `faculty` VARCHAR(100) NOT NULL,
  `room` VARCHAR(50) NOT NULL,
  `startTime` VARCHAR(20) NOT NULL,
  `endTime` VARCHAR(20) NOT NULL,
  `type` ENUM('Theory', 'Lab') DEFAULT 'Theory',
  `semester` INT DEFAULT 10,
  `department` VARCHAR(100) DEFAULT 'Class 10 - Section A',
  `isCancelled` TINYINT(1) DEFAULT 0,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 5. Results Table
CREATE TABLE `results` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `studentId` INT NOT NULL,
  `semester` INT DEFAULT 10,
  `subject` VARCHAR(100) NOT NULL,
  `maxMarks` INT DEFAULT 100,
  `marksObtained` INT NOT NULL,
  `grade` VARCHAR(10) NOT NULL,
  `internalMarks` INT DEFAULT 28,
  `externalMarks` INT DEFAULT 58,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE CASCADE
);

-- 6. Fees Table
CREATE TABLE `fees` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `studentId` INT NOT NULL,
  `purpose` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `date` VARCHAR(50) DEFAULT '',
  `status` ENUM('Paid', 'Due', 'Pending') DEFAULT 'Paid',
  `receiptUrl` VARCHAR(255) DEFAULT '',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE CASCADE
);

-- 7. Complaints Table
CREATE TABLE `complaints` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `ticketId` VARCHAR(50) UNIQUE NOT NULL,
  `studentId` INT NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT NOT NULL,
  `priority` ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
  `status` ENUM('Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected') DEFAULT 'Under Review',
  `attachment` VARCHAR(255) DEFAULT '',
  `adminResponse` TEXT,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE CASCADE
);

-- 8. Notices Table
CREATE TABLE `notices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `category` ENUM('Academic', 'Examination', 'Fees', 'Events', 'General') DEFAULT 'Academic',
  `content` TEXT NOT NULL,
  `date` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `postedBy` VARCHAR(100) DEFAULT 'Academic Office',
  `isImportant` TINYINT(1) DEFAULT 0,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================================
-- SEED DATA MATCHING REFERENCE SCREENSHOTS
-- ========================================================

-- Insert Users (Password: password123 hashed via bcrypt)
-- Using precomputed bcrypt for 'password123': $2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `avatar`, `phoneNumber`) VALUES
(1, 'Debasish Pradhan', 'student@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80', '+91 91234 56789'),
(2, 'Mrs. Sunita Sharma', 'teacher@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'teacher', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80', '+91 98765 43210'),
(3, 'Chief Administrator', 'admin@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'admin', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80', '+91 90000 11111'),
(4, 'Rohan Sharma', 'rohan@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80', '+91 91234 56700'),
(5, 'Subham Mohanty', 'subham@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80', '+91 91234 56711'),
(6, 'Ananya Patnaik', 'ananya@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80', '+91 91234 56712'),
(7, 'Priyanshu Rout', 'priyanshu@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80', '+91 91234 56713'),
(8, 'Smaranika Behera', 'smaranika@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=250&q=80', '+91 91234 56714'),
(9, 'Biswajit Nayak', 'biswajit@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80', '+91 91234 56715'),
(10, 'Ipsita Swain', 'ipsita@schoolerp.edu', '$2a$10$w4.z3aZ/jDcrP248V9g2Z.mBw68v7xV9.w8B.E.fM.uE3FfM7k3tW', 'student', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80', '+91 91234 56716');

-- Insert Student Profiles (8 Students)
INSERT INTO `students` (`id`, `userId`, `rollNumber`, `registrationNumber`, `course`, `department`, `currentSemester`, `batch`, `sgpa`, `cgpa`, `proctorName`, `proctorEmail`, `proctorPhone`, `proctorCabin`, `totalFee`, `paidFee`, `dueFee`) VALUES
(1, 1, '18', 'SCH-2022-10A-018', 'Secondary School (CBSE)', 'Class 10 - Section A', 10, 'Class 10-A | Academic Year 2025-26', 9.20, 9.18, 'Mrs. Sunita Sharma', 'sunita.sharma@schoolerp.edu', '+91 98765 43210', 'Classroom 10-A (2nd Floor)', 45000.00, 41500.00, 3500.00),
(2, 4, '22CSE088', 'REG-2022-CSE-088', 'Secondary School (CBSE)', 'Class 10 - Section B', 10, 'Class 10-B | Academic Year 2025-26', 8.60, 8.55, 'Mr. R. K. Mishra', 'rk.mishra@schoolerp.edu', '+91 98765 22334', 'Classroom 10-B (2nd Floor)', 45000.00, 45000.00, 0.00),
(3, 5, '11', 'SCH-2022-10A-011', 'Secondary School (CBSE)', 'Class 10 - Section A', 10, 'Class 10-A | Academic Year 2025-26', 9.40, 9.35, 'Mrs. Sunita Sharma', 'sunita.sharma@schoolerp.edu', '+91 98765 43210', 'Classroom 10-A (2nd Floor)', 45000.00, 45000.00, 0.00),
(4, 6, '12', 'SCH-2022-10A-012', 'Secondary School (CBSE)', 'Class 10 - Section A', 10, 'Class 10-A | Academic Year 2025-26', 9.30, 9.24, 'Mrs. Sunita Sharma', 'sunita.sharma@schoolerp.edu', '+91 98765 43210', 'Classroom 10-A (2nd Floor)', 45000.00, 42500.00, 2500.00),
(5, 7, '13', 'SCH-2022-10A-013', 'Secondary School (CBSE)', 'Class 10 - Section A', 10, 'Class 10-A | Academic Year 2025-26', 8.90, 8.85, 'Mrs. Sunita Sharma', 'sunita.sharma@schoolerp.edu', '+91 98765 43210', 'Classroom 10-A (2nd Floor)', 45000.00, 45000.00, 0.00),
(6, 8, '14', 'SCH-2022-10A-014', 'Secondary School (CBSE)', 'Class 10 - Section A', 10, 'Class 10-A | Academic Year 2025-26', 8.80, 8.76, 'Mrs. Sunita Sharma', 'sunita.sharma@schoolerp.edu', '+91 98765 43210', 'Classroom 10-A (2nd Floor)', 45000.00, 41500.00, 3500.00),
(7, 9, '15', 'SCH-2022-10B-015', 'Secondary School (CBSE)', 'Class 10 - Section B', 10, 'Class 10-B | Academic Year 2025-26', 8.50, 8.42, 'Mr. R. K. Mishra', 'rk.mishra@schoolerp.edu', '+91 98765 22334', 'Classroom 10-B (2nd Floor)', 45000.00, 43500.00, 1500.00),
(8, 10, '16', 'SCH-2022-10B-016', 'Secondary School (CBSE)', 'Class 10 - Section B', 10, 'Class 10-B | Academic Year 2025-26', 9.00, 8.95, 'Mr. R. K. Mishra', 'rk.mishra@schoolerp.edu', '+91 98765 22334', 'Classroom 10-B (2nd Floor)', 45000.00, 45000.00, 0.00);

-- Insert Attendance Records (School Syllabus)
INSERT INTO `attendance` (`studentId`, `subject`, `type`, `totalClasses`, `presentClasses`, `absentClasses`, `percentage`) VALUES
(1, 'Mathematics', 'Theory', 38, 36, 2, 94.74),
(1, 'Science', 'Theory', 36, 33, 3, 91.67),
(1, 'Chemistry', 'Lab', 34, 31, 3, 91.18),
(1, 'General Knowledge (GK)', 'Theory', 36, 32, 4, 88.89),
(1, 'Odia', 'Theory', 36, 33, 3, 91.67);

-- Insert Timetable (School Syllabus)
INSERT INTO `timetable` (`day`, `periodNumber`, `subject`, `faculty`, `room`, `startTime`, `endTime`, `type`, `semester`) VALUES
('Monday', 1, 'Mathematics', 'Mr. R. K. Mishra', 'Class 10-A', '08:30 AM', '09:15 AM', 'Theory', 10),
('Monday', 2, 'Science', 'Mrs. Sunita Sharma', 'Science Lab', '09:15 AM', '10:00 AM', 'Theory', 10),
('Monday', 3, 'Chemistry', 'Dr. S. Mohanty', 'Chemistry Lab', '10:15 AM', '11:00 AM', 'Lab', 10),
('Monday', 4, 'General Knowledge (GK)', 'Mr. P. K. Sahoo', 'Class 10-A', '11:00 AM', '11:45 AM', 'Theory', 10),
('Monday', 5, 'Odia', 'Mrs. Sasmita Panda', 'Class 10-A', '12:15 PM', '01:00 PM', 'Theory', 10),
('Tuesday', 1, 'Science', 'Mrs. Sunita Sharma', 'Science Lab', '08:30 AM', '09:15 AM', 'Theory', 10),
('Tuesday', 2, 'Mathematics', 'Mr. R. K. Mishra', 'Class 10-A', '09:15 AM', '10:00 AM', 'Theory', 10),
('Tuesday', 3, 'Odia', 'Mrs. Sasmita Panda', 'Class 10-A', '10:15 AM', '11:00 AM', 'Theory', 10),
('Tuesday', 4, 'Chemistry', 'Dr. S. Mohanty', 'Chemistry Lab', '11:00 AM', '11:45 AM', 'Lab', 10);

-- Insert School Report Card Results
INSERT INTO `results` (`studentId`, `semester`, `subject`, `maxMarks`, `marksObtained`, `grade`) VALUES
(1, 10, 'Mathematics', 100, 95, 'A1'),
(1, 10, 'Science', 100, 92, 'A1'),
(1, 10, 'Chemistry', 100, 90, 'A1'),
(1, 10, 'General Knowledge (GK)', 100, 94, 'A1'),
(1, 10, 'Odia', 100, 91, 'A1');

-- Insert Fee Ledger
INSERT INTO `fees` (`studentId`, `purpose`, `amount`, `date`, `status`) VALUES
(1, 'Term 1 Tuition Fee', 18000.00, '10 Apr 2025', 'Paid'),
(1, 'School Transport / Bus Fee', 15000.00, '15 Apr 2025', 'Paid'),
(1, 'Annual Activity & Lab Fee', 8500.00, '10 Jul 2025', 'Paid'),
(1, 'Term 2 Tuition Fee', 3500.00, '-', 'Due');

-- Insert Complaints / Requests
INSERT INTO `complaints` (`ticketId`, `studentId`, `category`, `title`, `description`, `priority`, `status`, `adminResponse`) VALUES
('#REQ-104', 1, 'Leave Application', 'Medical Leave for 2 days', 'Absent on Monday & Tuesday due to viral fever. Doctor prescription attached.', 'Medium', 'Under Review', NULL),
('#REQ-089', 1, 'Transport / Bus', 'Bus Route 7 Stop Query', 'Requesting temporary stop change to City Center Gate 2 during road construction.', 'Low', 'Resolved', 'Approved by Transport Office.'),
('#REQ-067', 1, 'Fee Receipt', 'Term 1 Fee Receipt Request', 'Need duplicate fee receipt copy for parent records.', 'Medium', 'Resolved', 'Signed receipt updated and available in School Fees section.');
