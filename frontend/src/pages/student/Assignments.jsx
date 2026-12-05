import React, { useState } from 'react';
import { FileText, Upload, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Assignments = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'Trigonometry & Quadratic Equations Practice Worksheet',
      subject: 'Mathematics',
      faculty: 'Mrs. Sunita Sharma',
      dueDate: '16 May 2026',
      status: 'Pending',
      marks: 'Pending',
    },
    {
      id: 2,
      title: 'Science Practical File: Light Reflection & Human Eye Diagrams',
      subject: 'Science',
      faculty: 'Mrs. Sunita Sharma',
      dueDate: '16 Feb 2026',
      status: 'Submitted',
      marks: '19 / 20',
    },
    {
      id: 3,
      title: 'Chemistry Lab Record: Acids, Bases & Periodic Classification',
      subject: 'Chemistry',
      faculty: 'Dr. S. Mohanty',
      dueDate: '12 Feb 2026',
      status: 'Graded',
      marks: '18 / 20',
    },
    {
      id: 4,
      title: 'General Knowledge Quiz Preparation: Indian History & Current Affairs',
      subject: 'General Knowledge (GK)',
      faculty: 'Mr. P. K. Sahoo',
      dueDate: '22 Feb 2026',
      status: 'Pending',
      marks: 'Pending',
    },
    {
      id: 5,
      title: 'Odia Sahitya Rachana: "Prakruti O Manisha" Essay & Grammar',
      subject: 'Odia',
      faculty: 'Mrs. Sasmita Panda',
      dueDate: '24 Feb 2026',
      status: 'Pending',
      marks: 'Pending',
    },
  ]);

  const [activeUploadId, setActiveUploadId] = useState(null);

  const handleUpload = (id) => {
    setAssignments(
      assignments.map((a) => (a.id === id ? { ...a, status: 'Submitted' } : a))
    );
    toast.success('Assignment submitted successfully!');
    setActiveUploadId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Assignments</h1>
        <p className="text-sm text-gray-400 mt-1">Coursework tasks, submission portals, and grading evaluation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {assignments.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-3xl glass-panel hover:border-cyan-400/35 hover:-translate-y-1 transition-all duration-300 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 text-xs font-bold rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
                {item.subject}
              </span>
              <span
                className={`text-xs px-3 py-0.5 rounded-full font-bold ${
                  item.status === 'Graded' || item.status === 'Submitted'
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                    : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                }`}
              >
                {item.status}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 mt-1">Teacher: {item.faculty}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 py-2.5 border-y border-white/[0.08]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Due: {item.dueDate}
              </span>
              <span>Marks: <strong className="text-white">{item.marks}</strong></span>
            </div>

            {item.status === 'Pending' ? (
              <div>
                <input
                  type="file"
                  id={`file-${item.id}`}
                  className="hidden"
                  onChange={() => handleUpload(item.id)}
                />
                <label
                  htmlFor={`file-${item.id}`}
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition shadow-[0_8px_20px_-4px_rgba(6,182,212,0.45)]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload & Submit Work</span>
                </label>
              </div>
            ) : (
              <div className="py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-center text-xs text-emerald-300 font-semibold flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Work Verified & Recorded</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;
