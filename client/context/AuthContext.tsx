import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '@/constants/Config';

// Define the shape of the context data
interface AuthUser { id: number; identifier: string; firstName: string; lastName: string }
interface AuthContextData {
  user: AuthUser | null;
  token: string | null;
  login: (identifier: string, pass: string) => Promise<boolean>;
  signup: (payload: Record<string, any>) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

// Create the context with a default value
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Export a hook to use the context
export function useAuth() {
  return useContext(AuthContext);
}

// Create the provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Persist with SecureStore/AsyncStorage
    setIsLoading(false);
  }, []);

  const login = async (identifier: string, pass: string) => {
    try {
      const res = await fetch(api('/api/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password: pass }),
      });
      if (!res.ok) return false;
      const data = await res.json();
      setToken(data.token);
      setUser(data.user);
      return true;
    } catch (e) {
      return false;
    }
  };

  const signup = async (payload: Record<string, any>) => {
    try {
      const res = await fetch(api('/api/signup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return false;
      return true;
    } catch (e) {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
