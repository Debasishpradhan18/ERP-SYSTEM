import React, { useState, useEffect } from 'react';
import { GraduationCap, QrCode, Download, Printer, ShieldCheck, X, RotateCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';

const getInitials = (name) =>
  (name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const StudentIDCardModal = ({ isOpen, onClose, student: studentProp = null }) => {
  const { user } = useAuth();
  const [fetchedStudent, setFetchedStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (!isOpen || studentProp) return;
    let active = true;

    const loadStudent = async () => {
      setLoading(true);
      try {
        const res = await api.get('/student/dashboard');
        if (active && res.data?.success && res.data.data?.student) {
          setFetchedStudent(res.data.data.student);
        }
      } catch {
        // Fallback smoothly to user.profile already stored in AuthContext
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStudent();
    return () => {
      active = false;
    };
  }, [isOpen, studentProp]);

  if (!isOpen) return null;

  const profile = user?.profile || {};
  const source = studentProp || fetchedStudent || {};

  const student = {
    name: source.name || user?.name || 'Student',
    avatar: user?.avatar !== undefined ? user.avatar : (source.avatar || ''),
    rollNumber: source.rollNumber || user?.rollNumber || profile.rollNumber || 'N/A',
    admissionNumber: source.admissionNumber || user?.admissionNumber || profile.registrationNumber || 'N/A',
    department: source.department || user?.department || profile.department || 'Class 10',
    batch: source.batch || user?.batch || profile.batch || 'Academic Year 2025-26',
    bloodGroup: source.bloodGroup || profile.bloodGroup || 'O+',
    busRoute: source.busRoute || profile.busRoute || 'School Transport',
    parentPhone: source.parentPhone || profile.parentPhone || user?.phoneNumber || 'Not listed',
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.success(`Opening print/PDF view for ${student.name}'s ID Card...`);
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm flex flex-col items-center">
        {/* Controls Bar */}
        <div className="w-full flex items-center justify-between pb-3 text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-bold">Official Virtual ID Card</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* The ID Card Container with Frosted Glass 3D Flip Effect */}
        <div
          className="w-full glass-panel border border-cyan-400/35 rounded-3xl p-6 shadow-[0_24px_60px_-10px_rgba(6,182,212,0.35)] relative overflow-hidden text-center cursor-pointer select-none animate-page-enter"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Subtle Watermark Seal */}
          <div className="absolute right-[-20px] top-[-20px] opacity-5 pointer-events-none">
            <GraduationCap className="w-64 h-64 text-white" />
          </div>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full border-4 border-white/10 border-t-cyan-400 animate-spin" />
              <p className="text-xs text-slate-400">Loading ID card...</p>
            </div>
          ) : !isFlipped ? (
            /* FRONT SIDE OF ID CARD */
            <div className="space-y-4">
              {/* Header */}
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-left">
                  <div className="p-1.5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg text-white">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white tracking-wider uppercase">SCHOOL ERP</h3>
                    <p className="text-[9px] text-cyan-300 uppercase font-bold tracking-widest">Student Identity Card</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/30 font-bold">
                  ACTIVE
                </span>
              </div>

              {/* Student Photo */}
              <div className="relative inline-block mx-auto">
                {student.avatar ? (
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-24 h-24 rounded-2xl object-cover ring-4 ring-cyan-400/50 shadow-xl mx-auto"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-purple-500/20 border border-cyan-400/35 ring-4 ring-cyan-400/25 shadow-xl mx-auto flex items-center justify-center text-cyan-200 text-2xl font-black">
                    {getInitials(student.name)}
                  </div>
                )}
                <span className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 rounded-full ring-2 ring-[#0B0E17]" />
              </div>

              {/* Student Name & Roll Number */}
              <div>
                <h2 className="text-lg font-black text-white tracking-tight">{student.name}</h2>
                <p className="text-xs font-mono font-bold text-cyan-300 mt-0.5">
                  Roll No: {student.rollNumber} &bull; {student.admissionNumber}
                </p>
                <p className="text-xs text-slate-300 font-medium mt-0.5">{student.department}</p>
              </div>

              {/* Grid Metadata */}
              <div className="grid grid-cols-2 gap-2 text-left glass-card-inner p-3 rounded-2xl text-[11px]">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Academic Year</span>
                  <span className="font-bold text-white">2025 – 2026</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Blood Group</span>
                  <span className="font-bold text-rose-400">{student.bloodGroup}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Bus Route</span>
                  <span className="font-bold text-white truncate block">{student.busRoute}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-semibold">Parent Contact</span>
                  <span className="font-bold text-emerald-300">{student.parentPhone}</span>
                </div>
              </div>

              {/* Barcode & Security Chip */}
              <div className="pt-2 flex items-center justify-between">
                <div className="text-left font-mono tracking-widest text-xs text-slate-400">
                  |||||| |||| |||||||| |||||
                </div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <RotateCw className="w-3 h-3 text-cyan-400" /> Tap to Flip
                </span>
              </div>
            </div>
          ) : (
            /* BACK SIDE OF ID CARD */
            <div className="space-y-4 py-2">
              <div className="border-b border-white/[0.08] pb-2 text-left">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">School Guidelines</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  1. The student must carry and display this identity card while on school premises and during school transport.
                  <br />
                  2. In case of card loss, immediately inform the Principal / Administrative Office for replacement.
                </p>
              </div>

              <div className="p-3 glass-card-inner rounded-2xl text-left text-xs space-y-1">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">School Campus Address</p>
                <p className="text-white font-medium">Model Secondary School, Sector 4, Academic Enclave</p>
                <p className="text-slate-400 text-[11px]">Email: contact@schoolerp.edu | Phone: +91 98765 43210</p>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                <div className="text-left">
                  <p className="text-[10px] font-mono text-cyan-300 font-bold">DIGITALLY AUTHORIZED</p>
                  <p className="text-[9px] text-slate-400">Office of the Principal</p>
                </div>
                <div className="p-2 bg-white rounded-lg">
                  <QrCode className="w-10 h-10 text-black" />
                </div>
              </div>

              <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1 pt-2">
                <RotateCw className="w-3 h-3 text-cyan-400" /> Tap to view front
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons Below Card */}
        <div className="mt-4 flex items-center gap-3 w-full">
          <button
            onClick={handleDownload}
            className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white rounded-xl text-xs font-bold transition shadow-[0_8px_20px_-4px_rgba(6,182,212,0.5)] flex items-center justify-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Card</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 glass-card-inner hover:bg-white/[0.1] text-slate-200 rounded-xl text-xs font-semibold transition flex items-center gap-2"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentIDCardModal;
