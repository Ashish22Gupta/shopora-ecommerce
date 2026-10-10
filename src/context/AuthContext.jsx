import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
const MOCK_USERS = {
  'demo@shopora.com': {
    password: 'demo123',
    name: 'Demo User',
    role: 'customer',
  },
  'admin@shopora.com': {
    password: 'admin123',
    name: 'Admin',
    role: 'admin',
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const login = (email, password) => {
    const clean = email.trim().toLowerCase();
    const found = MOCK_USERS[clean];

    if (found && found.password === password) {
      setUser({
        email: clean,
        name: found.name,
        role: found.role,
      });
      return { ok: true, user: { email: clean, name: found.name, role: found.role } };
    }

    if (password.length >= 6 && !clean.includes('admin')) {
      setUser({ email: clean, name: clean.split('@')[0], role: 'customer' });
      return { ok: true };
    }

    return {
      ok: false,
      message: 'Invalid credentials (try demo@shopora.com / demo123)',
    };
  };

  const register = (name, email, password) => {
    if (password.length < 6) {
      return { ok: false, message: 'Password must be 6+ characters' };
    }
    setUser({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      role: 'customer',
    });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};