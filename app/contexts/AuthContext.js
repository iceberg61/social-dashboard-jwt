'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const tokenCookie = document.cookie.split('; ').find(row => row.startsWith('token='));
    const userCookie = document.cookie.split('; ').find(row => row.startsWith('user='));
    
    if (tokenCookie && userCookie) {
      try {
        const userData = JSON.parse(decodeURIComponent(userCookie.split('=')[1]));
        setUser(userData);
      } catch (e) {
        document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
        document.cookie = 'user=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
      }
    }
    setLoading(false);
  }, []);

  const login = async (loginField, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginField, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        const accessToken = data.accessToken;
        const refreshToken = data.refreshToken;
        // Use HTTPOnly cookies via Response headers (server-side)
        document.cookie = `token=${accessToken}; HttpOnly; Path=/; Max-Age=900; SameSite=Strict`;
        document.cookie = `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=${7*24*60*60}; SameSite=Strict`;
        setUser(data.user);
        return { success: true };
    }
      return { success: false, error: data.error };
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const signup = async (username, email, password) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        const accessToken = data.accessToken;
        const refreshToken = data.refreshToken;
        document.cookie = `token=${accessToken}; HttpOnly; Path=/; Max-Age=900; SameSite=Strict`;
        document.cookie = `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=${7*24*60*60}; SameSite=Strict`;
        setUser(data.user);
        return { success: true };
    }
      return { success: false, error: data.error };
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const logout = () => {
    // Clear cookies server-side (ideal) or client-side
    document.cookie = 'token=; HttpOnly; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT';
    document.cookie = 'refreshToken=; HttpOnly; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT';
    setUser(null);
    router.push('/login');
    };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};