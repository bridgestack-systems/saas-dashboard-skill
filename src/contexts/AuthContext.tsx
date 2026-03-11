import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, Tenant, AuthState } from '../types';
import { TENANTS, DEMO_CREDENTIALS, USERS } from '../utils/mockData';
import { getStoredAuth, setStoredAuth, clearStoredAuth, seedTenantData } from '../utils/storage';

interface AuthContextValue extends AuthState {
  login: (tenantId: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    tenant: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored) {
      const user = USERS.find((u) => u.id === stored.userId && u.tenantId === stored.tenantId);
      const tenant = TENANTS.find((t) => t.id === stored.tenantId);
      if (user && tenant) {
        seedTenantData(tenant.id);
        setState({ user, tenant, isAuthenticated: true, isLoading: false });
        return;
      }
    }
    setState((s) => ({ ...s, isLoading: false }));
  }, []);

  const login = useCallback(async (tenantId: string, email: string, password: string): Promise<boolean> => {
    setState((s) => ({ ...s, isLoading: true }));
    await new Promise((r) => setTimeout(r, 600)); // simulate network

    const creds = DEMO_CREDENTIALS[tenantId] ?? [];
    const match = creds.find((c) => c.email === email && c.password === password);
    if (!match) {
      setState((s) => ({ ...s, isLoading: false }));
      return false;
    }

    const user = USERS.find((u) => u.id === match.userId)!;
    const tenant = TENANTS.find((t) => t.id === tenantId)!;
    seedTenantData(tenantId);
    setStoredAuth(user.id, tenantId);
    setState({ user, tenant, isAuthenticated: true, isLoading: false });
    return true;
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setState({ user: null, tenant: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
