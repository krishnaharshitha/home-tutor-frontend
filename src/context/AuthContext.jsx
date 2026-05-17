// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';
const PRO_KEY = 'auth_is_pro';
const PRO_MAP_KEY = 'auth_pro_map'; // JSON map of email|id -> 'true'/'false'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPro, setIsPro] = useState(false);

  const checkProStatus = async (email, token) => {
    try {
      // Fast local lookup so UI can react immediately while we verify with server
      const getLocalProForUser = (identifier) => {
        try {
          // If old single-key exists, respect it as fallback
          const legacy = localStorage.getItem(PRO_KEY);
          if (legacy === 'true') return true;

          const mapRaw = localStorage.getItem(PRO_MAP_KEY);
          if (!mapRaw) return false;
          const map = JSON.parse(mapRaw || '{}');
          return !!map[identifier];
        } catch (e) {
          console.debug('[AuthContext] getLocalProForUser error', e);
          return false;
        }
      };

      const setLocalProForUser = (identifier, value) => {
        try {
          const mapRaw = localStorage.getItem(PRO_MAP_KEY);
          const map = mapRaw ? JSON.parse(mapRaw) : {};
          if (value) map[identifier] = true;
          else delete map[identifier];
          localStorage.setItem(PRO_MAP_KEY, JSON.stringify(map));
          console.debug('[AuthContext] setLocalProForUser:', identifier, value);
        } catch (e) {
          console.debug('[AuthContext] setLocalProForUser error', e);
        }
      };

  // determine best identifier (prefer stored user id, fallback to email)
  const currentUser = JSON.parse(localStorage.getItem(USER_KEY) || '{}');
  const identifier = currentUser?.id || currentUser?._id || currentUser?.email || email || '';
      const localFlag = getLocalProForUser(identifier || '');
      if (!token) {
        console.debug('[AuthContext] No token present; using local pro flag for', identifier, localFlag);
        setIsPro(localFlag);
        return localFlag;
      }

      if (!email) {
        console.debug('[AuthContext] No email present; using local pro flag for', identifier, localFlag);
        setIsPro(localFlag);
        return localFlag;
      }

      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      console.debug('[AuthContext] Verifying pro status with server for:', email);

      try {
        // Prefer calling the POST /check-subscription endpoint which returns a boolean
        // Note: backend's check-subscription currently reads request.getEmail() and
        // then calls repository.findByUserId(...). To maximize compatibility we
        // send the user's internal id (when available) in the `email` field so
        // the server will search by userId. We also include userId explicitly.
        const payload = {
          email: identifier,
          userId: identifier
        };

        const res = await fetch(`${API_BASE}/api/pro/check-subscription`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          // endpoint returns a boolean
          const hasActiveSub = await res.json();
          const truthy = !!hasActiveSub;
          console.debug('[AuthContext] Server pro boolean response for', identifier, truthy);
          setIsPro(truthy);
          setLocalProForUser(identifier, truthy);
          return truthy;
        }

        // Non-OK: fallback to local flag
        console.debug('[AuthContext] Pro verify endpoint returned non-OK status; keeping local flag:', localFlag, res.status);
        setIsPro(localFlag);
        return localFlag;
      } catch (err) {
        console.debug('[AuthContext] Network/error verifying pro; using local flag:', err);
        setIsPro(localFlag);
        return localFlag;
      }
    } catch (err) {
      console.error('[AuthContext] Error in checkProStatus:', err);
      return false;
    }
  };

  useEffect(() => {
    const initialize = async () => {
      // Start with clean state
      setIsPro(false);
      setIsAdmin(false);
      
      const token = localStorage.getItem(TOKEN_KEY);
      const savedUser = localStorage.getItem(USER_KEY);
      
      if (!token || !savedUser) {
        clearAuthState();
        setLoading(false);
        return;
      }
      
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        
        // Set admin status
        const isAdminUser = parsedUser.role === 'admin' || 
                          parsedUser.email === 'singuluridurgaprasad92@gmail.com';
        setIsAdmin(isAdminUser);

        // Load per-user pro flag quickly so UI reflects previous state while we verify with server
        try {
          const mapRaw = localStorage.getItem(PRO_MAP_KEY);
          if (mapRaw) {
            const map = JSON.parse(mapRaw);
            // prefer internal id as canonical identifier, fallback to email
            const lookupKey = parsedUser.id || parsedUser._id || parsedUser.email;
            const has = !!map[lookupKey];
            setIsPro(has);
          }
        } catch (e) {
          // fallback: legacy single-key
          const localPro = localStorage.getItem(PRO_KEY) === 'true';
          setIsPro(localPro);
        }

        // Verify pro status with server when we have an email/token. Server is authoritative.
        if (parsedUser.email) {
          console.debug('[AuthContext] Verifying pro status for:', parsedUser.email);
          const isProUser = await checkProStatus(parsedUser.email, token);
          setIsPro(isProUser);
        }
      } catch (e) {
        console.error('[AuthContext] Init error:', e);
        clearAuthState();
      }
      
      setLoading(false);
    };

    initialize();

    // Expose a small debug helper on window for interactive troubleshooting
    try {
      if (typeof window !== 'undefined') {
        window.__auth_debug = window.__auth_debug || {};
        window.__auth_debug.getState = () => ({
          user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
          token: localStorage.getItem(TOKEN_KEY),
          pro_map: JSON.parse(localStorage.getItem(PRO_MAP_KEY) || '{}'),
          legacy_pro: localStorage.getItem(PRO_KEY)
        });
        window.__auth_debug.setProFor = (identifier, val) => {
          try {
            const raw = localStorage.getItem(PRO_MAP_KEY);
            const map = raw ? JSON.parse(raw) : {};
            if (val) map[identifier] = true;
            else delete map[identifier];
            localStorage.setItem(PRO_MAP_KEY, JSON.stringify(map));
            console.debug('[__auth_debug] setProFor', identifier, val);
            return true;
          } catch (e) {
            console.error('[__auth_debug] setProFor error', e);
            return false;
          }
        };
        window.__auth_debug.runVerify = async () => {
          try {
            const st = window.__auth_debug.getState();
            const id = (st.user && (st.user.id || st.user._id || st.user.email)) || '';
            console.debug('[__auth_debug] running verify for', id);
            const result = await checkProStatus(id, st.token);
            console.debug('[__auth_debug] verify result', result);
            return result;
          } catch (e) {
            console.error('[__auth_debug] runVerify error', e);
            throw e;
          }
        };
      }
    } catch (e) {
      console.debug('[AuthContext] could not attach debug helper', e);
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      // Check for admin credentials first
      if (email === 'singuluridurgaprasad92@gmail.com' && password === 'Durgaprasad.7@') {
        const adminUser = {
          email: 'singuluridurgaprasad92@gmail.com',
          fullName: 'Durga Prasad',
          role: 'admin',
          id: 'admin-1'
        };
        localStorage.setItem(TOKEN_KEY, 'admin-token');
        localStorage.setItem(USER_KEY, JSON.stringify(adminUser));
        localStorage.setItem(PRO_KEY, 'false');
        setUser(adminUser);
        setIsAdmin(true);
        setIsPro(false);
        setLoading(false);
        return;
      }

      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${API_BASE}/api/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Login failed (${res.status})`);
      }

      const data = await res.json();
      console.debug('[AuthContext] Login response:', data);
      
      // Try multiple token locations in response
      const token = data.token || data.accessToken || (data.user && data.user.token) || null;
      let userData = data.user || data;

      // Ensure we have a complete user object
      userData = {
        ...userData,
        token: token, // Include token in user object
        email: userData.email || email, // Ensure email is set
        role: userData.role || 'student', // Default role if not set
        fullName: userData.fullName || userData.name || email.split('@')[0] // Fallback name
      };

      if (!token) {
        console.error('[AuthContext] No token in response:', data);
        throw new Error('No token received');
      }

      // Store auth data
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(userData));

      console.debug('[AuthContext] Setting user data:', userData);
      setUser(userData);
      setIsAdmin(userData.role === 'admin' || userData.email === 'singuluridurgaprasad92@gmail.com');

      // Restore per-user pro flag quickly then verify with server
      try {
        const mapRaw = localStorage.getItem(PRO_MAP_KEY);
        if (mapRaw) {
          const map = JSON.parse(mapRaw);
          const lookupKey = userData.id || userData._id || userData.email;
          const has = !!map[lookupKey];
          setIsPro(has);
        } else {
          const legacy = localStorage.getItem(PRO_KEY) === 'true';
          setIsPro(legacy);
        }
      } catch (e) {
        const legacy = localStorage.getItem(PRO_KEY) === 'true';
        setIsPro(legacy);
      }

      console.debug('[AuthContext] Verifying pro status after login');
      const proStatus = await checkProStatus(userData.email, token);
      console.debug('[AuthContext] Pro status after login:', proStatus);

    } catch (err) {
      console.error('[AuthContext] Login error:', err);
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, userData) => {
    setLoading(true);
    setError(null);
    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          fullName: userData.name,
          role: userData.role,
          phone: userData.phone || '',
          location: userData.location || ''
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Registration failed (${res.status})`);
      }

      const data = await res.json();
      const token = data.token || data.accessToken;
      const newUser = data.user || data;

      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(newUser));
      setUser(newUser);
      setIsPro(false);
      localStorage.setItem(PRO_KEY, 'false');

    } catch (err) {
      console.error('[AuthContext] Registration error:', err);
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearAuthState = () => {
    // Clear state
    setUser(null);
    setIsAdmin(false);
    setIsPro(false);
    
    // Clear storage
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    // Do NOT remove the per-user pro map on logout — keep subscription state per account
    try {
      // remove legacy single-key but preserve per-user map
      localStorage.removeItem(PRO_KEY);
    } catch (e) {}
    
    // Clear any other related items
    try {
      localStorage.removeItem('pro_subscription');
      localStorage.removeItem('pro_status');
      sessionStorage.clear();
      
      // Remove any cached data
      if (window.caches) {
        caches.keys().then(names => {
          names.forEach(name => {
            caches.delete(name);
          });
        });
      }
    } catch (e) {
      console.debug('[AuthContext] Cleanup error:', e);
    }
  };

  const logout = () => {
    console.debug('[AuthContext] Logging out, clearing all state');
    clearAuthState();
    
    // Force a page reload to clear any remaining state
    window.location.href = '/auth';
  };

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    register,
    isAuthenticated: !!user,
    isAdmin,
    isPro,
    setIsPro
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};