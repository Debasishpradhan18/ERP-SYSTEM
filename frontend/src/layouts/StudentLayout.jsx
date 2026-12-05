import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';

const StudentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#08090D] text-slate-100 flex relative overflow-x-hidden">
      {/* Ambient Glassmorphism Background Glows & Grid */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-60 z-0" />
      <div className="fixed -top-32 left-48 w-[26rem] h-[26rem] bg-cyan-500/12 rounded-full blur-[140px] pointer-events-none animate-float-slow z-0" />
      <div className="fixed top-1/2 -right-24 w-[24rem] h-[24rem] bg-purple-600/12 rounded-full blur-[140px] pointer-events-none animate-float-reverse z-0" />
      <div className="fixed -bottom-32 left-1/3 w-[22rem] h-[22rem] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none animate-float-slow z-0" />

      {/* Glass Sidebar navigation */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main content body */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 relative z-10">
        {/* Sticky glass top navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Dynamic page content with smooth enter transition */}
        <main
          key={location.pathname}
          className="flex-1 p-4 sm:p-7 lg:p-8 max-w-7xl w-full mx-auto animate-page-enter"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
