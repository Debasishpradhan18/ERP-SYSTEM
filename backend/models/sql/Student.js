import { DataTypes } from 'sequelize';
import sequelize from '../../config/mysql.js';

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  rollNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  registrationNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  course: {
    type: DataTypes.STRING,
    defaultValue: 'Secondary School (CBSE)',
  },
  department: {
    type: DataTypes.STRING,
    defaultValue: 'Class 10 - Section A',
  },
  currentSemester: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  batch: {
    type: DataTypes.STRING,
    defaultValue: 'Class 10-A | Academic Year 2025-26',
  },
  sgpa: {
    type: DataTypes.DECIMAL(4, 2),
    defaultValue: 9.20,
  },
  cgpa: {
    type: DataTypes.DECIMAL(4, 2),
    defaultValue: 9.18,
  },
  proctorName: {
    type: DataTypes.STRING,
    defaultValue: 'Mrs. Sunita Sharma',
  },
  proctorEmail: {
    type: DataTypes.STRING,
    defaultValue: 'sunita.sharma@schoolerp.edu',
  },
  proctorPhone: {
    type: DataTypes.STRING,
    defaultValue: '+91 98765 43210',
  },
  proctorDepartment: {
    type: DataTypes.STRING,
    defaultValue: 'Senior Science Teacher',
  },
  proctorCabin: {
    type: DataTypes.STRING,
    defaultValue: 'Classroom 10-A (2nd Floor)',
  },
  totalFee: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 45000.00,
  },
  paidFee: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 41500.00,
  },
  dueFee: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 3500.00,
  },
}, {
  tableName: 'students',
  timestamps: true,
});

export default Student;
