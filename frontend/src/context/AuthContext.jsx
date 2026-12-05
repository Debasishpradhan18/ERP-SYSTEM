import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const normalizeRole = (role) => {
  if (!role) return null;
  const r = String(role).trim().toLowerCase();
  if (r === 'faculty') return 'teacher';
  return r;
};

export const getDashboardPath = (role) => {
  const normalized = normalizeRole(role);
  if (normalized === 'admin') return '/admin/dashboard';
  if (normalized === 'teacher') return '/teacher/dashboard';
  if (normalized === 'student') return '/student/dashboard';
  return '/';
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('campus_erp_token'));
  const [user, setUser] = useState(() => {
    const savedToken = localStorage.getItem('campus_erp_token');
    const savedUser = localStorage.getItem('campus_erp_user');
    if (!savedToken || !savedUser) return null;
    try {
      const parsed = JSON.parse(savedUser);
      parsed.role = normalizeRole(parsed.role);
      const userKey = parsed.email || parsed.rollNumber || parsed.id || 'user';
      const persistentAvatar =
        localStorage.getItem(`campus_erp_avatar_${userKey}`) ||
        localStorage.getItem('campus_erp_saved_avatar');
      if (persistentAvatar) {
        parsed.avatar = persistentAvatar;
      }
      return parsed;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(() => Boolean(localStorage.getItem('campus_erp_token')));

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('campus_erp_user');
    localStorage.removeItem('campus_erp_token');
  }, []);

  // Verify stored JWT with backend on mount so tampered localStorage roles or expired tokens are rejected
  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      const storedToken = localStorage.getItem('campus_erp_token');
      if (!storedToken) {
        if (isMounted) {
          setUser(null);
          setInitializing(false);
        }
        return;
      }

      try {
        const res = await api.get('/auth/me');
        if (isMounted && res.data?.success && res.data?.user) {
          const verifiedUser = {
            ...res.data.user,
            role: normalizeRole(res.data.user.role),
          };
          const userKey = verifiedUser.email || verifiedUser.rollNumber || verifiedUser.id || 'user';
          const persistentAvatar =
            localStorage.getItem(`campus_erp_avatar_${userKey}`) ||
            localStorage.getItem('campus_erp_saved_avatar');
          if (persistentAvatar && (!verifiedUser.avatar || verifiedUser.avatar.includes('photo-1534528741775-53994a69daeb'))) {
            verifiedUser.avatar = persistentAvatar;
          }
          setUser(verifiedUser);
          localStorage.setItem('campus_erp_user', JSON.stringify(verifiedUser));
        } else if (isMounted) {
          logout();
        }
      } catch (err) {
        if (isMounted) {
          logout();
        }
      } finally {
        if (isMounted) {
          setInitializing(false);
        }
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, [logout]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('campus_erp_token', token);
    } else {
      localStorage.removeItem('campus_erp_token');
    }
  }, [token]);

  const loginUser = async (identifierInput, password) => {
    setLoading(true);
    const identifier = (identifierInput || '').trim();

    try {
      const response = await api.post('/auth/login', {
        identifier,
        password,
      });

      if (response.data?.success && response.data?.token && response.data?.user) {
        const returnedUser = {
          ...response.data.user,
          role: normalizeRole(response.data.user.role),
        };
        const userKey = returnedUser.email || returnedUser.rollNumber || returnedUser.id || 'user';
        const persistentAvatar =
          localStorage.getItem(`campus_erp_avatar_${userKey}`) ||
          localStorage.getItem('campus_erp_saved_avatar');

        if (persistentAvatar && (!returnedUser.avatar || returnedUser.avatar.includes('photo-1534528741775-53994a69daeb'))) {
          returnedUser.avatar = persistentAvatar;
        } else if (returnedUser.avatar && !returnedUser.avatar.includes('photo-1534528741775-53994a69daeb')) {
          localStorage.setItem('campus_erp_saved_avatar', returnedUser.avatar);
          localStorage.setItem(`campus_erp_avatar_${userKey}`, returnedUser.avatar);
        }

        localStorage.setItem('campus_erp_token', response.data.token);
        localStorage.setItem('campus_erp_user', JSON.stringify(returnedUser));
        setToken(response.data.token);
        setUser(returnedUser);
        return { success: true, user: returnedUser };
      }

      return { success: false, message: response.data?.message || 'Authentication failed' };
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.code === 'ERR_NETWORK'
          ? 'Unable to connect to authentication server'
          : 'Invalid credentials');
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const role = normalizeRole(user?.role);
  const isAuthenticated = Boolean(user && token && role);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        isAuthenticated,
        initializing,
        loading,
        loginUser,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
