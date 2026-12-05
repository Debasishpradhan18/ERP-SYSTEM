import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Phone,
  Mail,
  ShieldCheck,
  Camera,
  Check,
  X,
  CreditCard,
  AlertCircle,
  RefreshCw,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import StudentIDCardModal from '../../components/common/StudentIDCardModal';
import toast from 'react-hot-toast';

const getInitials = (name) =>
  (name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const buildStudentFromUser = (userObj) => {
  if (!userObj) return null;
  const profile = userObj.profile || {};
  return {
    name: userObj.name || '',
    email: userObj.email || '',
    avatar: userObj.avatar || '',
    rollNumber: userObj.rollNumber || profile.rollNumber || '',
    admissionNumber: userObj.admissionNumber || profile.registrationNumber || '',
    department: userObj.department || profile.department || '',
    batch: userObj.batch || profile.batch || '',
    course: profile.course || '',
    currentSemester: profile.currentSemester || '',
    bloodGroup: profile.bloodGroup || 'O+',
    parentName: profile.parentName || '',
    parentPhone: profile.parentPhone || '',
    busRoute: profile.busRoute || '',
    proctor: {
      name: profile.proctorName || profile.proctor?.name || '',
      department: profile.proctorDepartment || profile.proctor?.department || '',
      phone: profile.proctorPhone || profile.proctor?.phone || '',
      email: profile.proctorEmail || profile.proctor?.email || '',
      cabin: profile.proctorCabin || profile.proctor?.cabin || '',
    },
  };
};

const StudentProfile = () => {
  const { user, setUser } = useAuth();
  const fileInputRef = useRef(null);

  const [student, setStudent] = useState(() => buildStudentFromUser(user));
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState('');

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [showIdCardModal, setShowIdCardModal] = useState(false);

  const fetchProfile = useCallback(async () => {
    setLoadingProfile(true);
    setProfileError('');
    try {
      const res = await api.get('/student/dashboard');
      if (res.data?.success && res.data.data?.student) {
        setStudent(res.data.data.student);
      } else {
        setProfileError('Unable to load student profile details.');
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to load student profile';
      setProfileError(message);
      if (!student && user) {
        setStudent(buildStudentFromUser(user));
      }
    } finally {
      setLoadingProfile(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file (PNG, JPG, WEBP, or GIF)');
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePicture = async () => {
    if (!selectedFile && !previewImage) return;
    setIsUploading(true);

    try {
      let finalAvatarUrl = '';

      if (selectedFile) {
        const formData = new FormData();
        formData.append('avatar', selectedFile);
        const res = await api.post('/auth/avatar', formData);
        if (res.data?.success && res.data?.avatar) {
          finalAvatarUrl = res.data.avatar;
        }
      } else if (previewImage) {
        const resJson = await api.post('/auth/avatar', { avatar: previewImage });
        if (resJson.data?.success && resJson.data?.avatar) {
          finalAvatarUrl = resJson.data.avatar;
        }
      }

      if (!finalAvatarUrl) {
        throw new Error('Server did not return a saved photo path');
      }

      const updatedUser = { ...user, avatar: finalAvatarUrl };
      setUser(updatedUser);
      setStudent((prev) => (prev ? { ...prev, avatar: finalAvatarUrl } : prev));
      localStorage.setItem('campus_erp_user', JSON.stringify(updatedUser));
      localStorage.removeItem('campus_erp_saved_avatar');

      toast.success('Profile picture saved permanently!');
      setPreviewImage(null);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to update profile picture');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeletePicture = async () => {
    setIsRemoving(true);
    try {
      await api.delete('/auth/avatar');
      const updatedUser = { ...user, avatar: '' };
      setUser(updatedUser);
      setStudent((prev) => (prev ? { ...prev, avatar: '' } : prev));
      localStorage.setItem('campus_erp_user', JSON.stringify(updatedUser));
      localStorage.removeItem('campus_erp_saved_avatar');
      const userKey = user?.email || user?.rollNumber || user?.id;
      if (userKey) localStorage.removeItem(`campus_erp_avatar_${userKey}`);

      setPreviewImage(null);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      toast.success('Profile picture removed!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove profile picture');
    } finally {
      setIsRemoving(false);
    }
  };

  const savedAvatar = user?.avatar ?? student?.avatar ?? '';
  const currentAvatar = previewImage || savedAvatar;

  if (loadingProfile && !student) {
    return (
      <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center gap-3 text-slate-300">
        <div className="w-9 h-9 rounded-full border-4 border-white/10 border-t-cyan-400 animate-spin" />
        <p className="text-xs uppercase tracking-wider text-slate-400">Loading student profile...</p>
      </div>
    );
  }

  if (profileError && !student) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center space-y-4">
        <div className="inline-flex p-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-300">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Unable to Load Profile</h2>
          <p className="text-xs text-slate-400 mt-1">{profileError}</p>
        </div>
        <button
          onClick={fetchProfile}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const displayName = student?.name || user?.name || 'Student';
  const displayBatch = student?.batch || user?.batch || 'Academic Year 2025-26';
  const displayDepartment = student?.department || user?.department || 'Not assigned';
  const displayRoll = student?.rollNumber || user?.rollNumber || 'N/A';
  const displayAdmission = student?.admissionNumber || user?.admissionNumber || 'N/A';
  const proctor = student?.proctor || {};

  return (
    <div className="space-y-6">
      {profileError && (
        <div className="glass-card-inner border-amber-400/30 bg-amber-500/10 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs text-amber-200">
          <span>Showing cached profile details ({profileError}).</span>
          <button onClick={fetchProfile} className="text-cyan-300 font-semibold hover:underline shrink-0">
            Retry
          </button>
        </div>
      )}

      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Student Profile</h1>
          <p className="text-sm text-slate-400 mt-1">Official Student Record & Class Teacher Details</p>
        </div>

        <button
          onClick={() => setShowIdCardModal(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 hover:brightness-110 text-white rounded-xl text-xs font-bold transition shadow-[0_8px_22px_-4px_rgba(6,182,212,0.5)] flex items-center gap-2 self-start sm:self-auto"
        >
          <CreditCard className="w-4 h-4" />
          <span>View School ID Card 🪪</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card with Photo Uploader */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col items-center text-center">
          {/* Avatar with Camera Overlay */}
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            {currentAvatar ? (
              <img
                src={currentAvatar}
                alt={displayName}
                className="w-32 h-32 rounded-full object-cover ring-4 ring-cyan-400/50 shadow-[0_0_25px_rgba(6,182,212,0.3)] transition duration-300 group-hover:brightness-75"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-purple-500/20 border border-cyan-400/35 ring-4 ring-cyan-400/20 shadow-[0_0_25px_rgba(6,182,212,0.18)] flex flex-col items-center justify-center text-cyan-200 transition duration-300 group-hover:brightness-75">
                {displayName ? (
                  <span className="text-3xl font-black tracking-tight">{getInitials(displayName)}</span>
                ) : (
                  <UserIcon className="w-12 h-12 text-cyan-300" />
                )}
              </div>
            )}

            {/* Camera Hover Overlay */}
            <div className="absolute inset-0 rounded-full bg-black/55 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-200 backdrop-blur-xs">
              <Camera className="w-7 h-7 text-cyan-400" />
              <span className="text-[11px] font-semibold mt-1">
                {currentAvatar ? 'Change Photo' : 'Upload Photo'}
              </span>
            </div>

            {/* Active Status Dot */}
            <span className="absolute bottom-1 right-2 p-2 bg-emerald-500 rounded-full ring-4 ring-[#0B0E17]" />

            {/* Hidden Native File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Action buttons if image is being previewed or saved */}
          {previewImage ? (
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={handleSavePicture}
                disabled={isUploading}
                className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 disabled:opacity-60 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-md transition"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isUploading ? 'Saving...' : 'Save Photo'}</span>
              </button>
              <button
                onClick={() => {
                  setPreviewImage(null);
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                disabled={isUploading}
                className="px-3 py-1.5 glass-card-inner hover:bg-white/[0.1] text-slate-300 text-xs font-medium rounded-lg flex items-center gap-1 transition disabled:opacity-50"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-1.5 glass-card-inner hover:bg-white/[0.1] text-cyan-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{savedAvatar ? 'Change Photo' : 'Choose Photo'}</span>
              </button>
              {savedAvatar && (
                <button
                  type="button"
                  onClick={handleDeletePicture}
                  disabled={isRemoving}
                  className="px-3 py-1.5 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isRemoving ? 'Removing...' : 'Remove'}</span>
                </button>
              )}
            </div>
          )}

          <h2 className="text-xl font-bold text-white mt-5">{displayName}</h2>
          <p className="text-xs text-cyan-300 font-semibold mt-0.5">{displayBatch}</p>
          <p className="text-xs text-slate-400">{displayDepartment}</p>

          <div className="w-full mt-6 pt-6 border-t border-white/[0.08] space-y-3 text-left text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Roll Number:</span>
              <span className="font-semibold text-white text-xs">{displayRoll}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Admission No:</span>
              <span className="font-semibold text-white text-xs">{displayAdmission}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Class & Section:</span>
              <span className="font-semibold text-white text-xs">{displayDepartment}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Email:</span>
              <span className="font-semibold text-white text-xs truncate max-w-[170px]">{student?.email || user?.email || 'N/A'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Blood Group:</span>
              <span className="font-semibold text-white text-xs">{student?.bloodGroup || 'O+'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Parent / Guardian:</span>
              <span className="font-semibold text-white text-xs">{student?.parentName || 'Parent / Guardian'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Bus / Transport:</span>
              <span className="font-semibold text-white text-xs">{student?.busRoute || 'School Transport'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400 text-xs">Enrollment Status:</span>
              <span className="font-semibold text-emerald-300 text-xs">Active Regular</span>
            </div>
          </div>
        </div>

        {/* Class Teacher Details Card */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]">
            <div className="p-3 bg-cyan-500/15 border border-cyan-400/25 rounded-2xl text-cyan-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Assigned Class Teacher</h3>
              <p className="text-xs text-slate-400">Class Mentor for academic progress and parent communication</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl glass-card-inner space-y-1">
              <p className="text-xs text-slate-400 font-semibold uppercase">Class Teacher</p>
              <p className="text-base font-bold text-white">{proctor.name || 'Assigned Class Teacher'}</p>
              <p className="text-xs text-cyan-300">{proctor.department || 'Secondary Wing'}</p>
            </div>

            <div className="p-4 rounded-2xl glass-card-inner space-y-1">
              <p className="text-xs text-slate-400 font-semibold uppercase">School Wing</p>
              <p className="text-base font-bold text-white">{student?.course || 'Secondary School (CBSE)'}</p>
              <p className="text-xs text-slate-400">{displayDepartment}</p>
            </div>

            <div className="p-4 rounded-2xl glass-card-inner space-y-1">
              <p className="text-xs text-slate-400 font-semibold uppercase">Contact Phone</p>
              <p className="text-base font-bold text-emerald-300 flex items-center gap-2">
                <Phone className="w-4 h-4" /> {proctor.phone || 'Not available'}
              </p>
              <p className="text-xs text-slate-400">Calling Hours: 02:00 PM - 04:00 PM</p>
            </div>

            <div className="p-4 rounded-2xl glass-card-inner space-y-1">
              <p className="text-xs text-slate-400 font-semibold uppercase">Teacher Email</p>
              <p className="text-base font-bold text-cyan-300 flex items-center gap-2 break-all">
                <Mail className="w-4 h-4 shrink-0" /> {proctor.email || 'Not available'}
              </p>
              <p className="text-xs text-slate-400">{proctor.cabin || 'Main Academic Block'}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl glass-card-inner text-xs text-slate-300 leading-relaxed">
            <strong className="text-white">Note:</strong> Parent-Teacher Meetings (PTM) are organized every month. For leave sanctions, school diary signatures, or academic guidance, parents can visit during visiting hours or submit a request directly through the School Helpdesk tab.
          </div>
        </div>
      </div>

      {/* Render the Virtual ID Card Modal */}
      <StudentIDCardModal
        isOpen={showIdCardModal}
        onClose={() => setShowIdCardModal(false)}
        student={student}
      />
    </div>
      );
};

      export default StudentProfile;
