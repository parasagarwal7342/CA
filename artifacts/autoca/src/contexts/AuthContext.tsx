import React, { createContext, useContext, useState, useEffect } from 'react';

type UserRole = 'consumer' | 'ca' | 'firm' | 'owner';

interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  tenantName?: string;
  quantumKeyId?: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
}

interface AuthContextType extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(() => {
    const stored = localStorage.getItem('autoca_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return { token: null, user: null };
      }
    }
    return { token: null, user: null };
  });

  const login = (token: string, user: User) => {
    const newState = { token, user };
    localStorage.setItem('autoca_user', JSON.stringify(newState));
    setAuthState(newState);
  };

  const logout = () => {
    localStorage.removeItem('autoca_user');
    setAuthState({ token: null, user: null });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, isAuthenticated: !!authState.token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
