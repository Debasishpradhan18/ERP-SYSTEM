import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Pin, AlertCircle, FileText } from 'lucide-react';
import api from '../../services/api';

const defaultNotices = [
  {
    id: 1,
    title: 'Term 2 Final Examination Schedule Announced',
    category: 'Examination',
    date: '12 Feb 2026',
    content: 'The Class 10 Term 2 Examinations (Mathematics, Science, Chemistry, GK, Odia & English) will commence from 16th Feb 2026. Students are requested to check the Examination tab for hall allotments.',
    isImportant: true,
    postedBy: 'Controller of Examinations',
  },
  {
    id: 2,
    title: 'Monthly Parent-Teacher Meeting (PTM) Notice',
    category: 'Events',
    date: '08 Feb 2026',
    content: 'All parents and guardians of Class 10-A students are invited for the upcoming Parent-Teacher Meeting scheduled this Saturday from 10:00 AM to 01:00 PM in Classroom 10-A.',
    isImportant: true,
    postedBy: 'Principal Office',
  },
  {
    id: 3,
    title: 'Term 2 Tuition & Bus Fee Payment Reminder',
    category: 'Fees',
    date: '02 Feb 2026',
    content: 'The last date to clear the remaining Term 2 school tuition and transport fee dues without late fine is 30th April 2026.',
    isImportant: false,
    postedBy: 'School Accounts Section',
  },
  {
    id: 4,
    title: 'Science & Chemistry Practical Record Submission',
    category: 'Academic',
    date: '28 Jan 2026',
    content: 'All Class 10 students must submit their signed Science & Chemistry lab practical notebooks along with Odia & GK project files to their respective Class Teachers before Friday.',
    isImportant: false,
    postedBy: 'Class Teacher (10-A)',
  },
];

const NoticeBoard = () => {
  const [filter, setFilter] = useState('All');
  const [notices, setNotices] = useState(defaultNotices);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get('/notices');
        if (res.data?.success && res.data.notices?.length) {
          setNotices(res.data.notices);
        }
      } catch (err) {
        console.warn('Using fallback notices:', err.message);
      }
    };
    fetchNotices();
  }, []);

  const filteredNotices = notices.filter(
    (n) => filter === 'All' || n.category === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">School Notice Board</h1>
          <p className="text-sm text-gray-400 mt-1">Official school circulars, exam dates, and PTM announcements</p>
        </div>

        <div className="flex bg-[#171d2b] p-1 rounded-xl border border-[#232a3b] self-start sm:self-auto">
          {['All', 'Examination', 'Academic', 'Fees', 'Events'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filter === cat
                  ? 'bg-[#079BB5] text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className={`p-6 rounded-2xl bg-[#121622] border transition hover:border-[#079BB5]/50 flex flex-col justify-between ${
              notice.isImportant ? 'border-[#079BB5]/40 shadow-lg shadow-[#079BB5]/5' : 'border-[#232a3b]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-[#079BB5]/10 text-[#079BB5] border border-[#079BB5]/20">
                  {notice.category}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {notice.date}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {notice.isImportant && <Pin className="w-4 h-4 text-[#079BB5] shrink-0" />}
                <span>{notice.title}</span>
              </h3>

              <p className="text-sm text-gray-300 mt-2.5 leading-relaxed">
                {notice.content}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#232a3b] flex items-center justify-between text-xs text-gray-400">
              <span>Authority: {notice.postedBy}</span>
              <span className="text-[#079BB5] font-medium cursor-pointer hover:underline">Read Circular →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoticeBoard;
