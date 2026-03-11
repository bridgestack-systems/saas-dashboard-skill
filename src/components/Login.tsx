import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { TENANTS, DEMO_CREDENTIALS } from '../utils/mockData';
import type { Tenant } from '../types';

export default function Login() {
  const { login, isLoading } = useAuth();
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleTenantSelect = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTenant) return;
    setError('');
    const ok = await login(selectedTenant.id, email, password);
    if (!ok) setError('Invalid email or password. Check the demo credentials below.');
  };

  const fillDemo = (cred: { email: string; password: string }) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-500 mb-4">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h1 className="text-3xl font-bold text-white">SaaS Dashboard</h1>
          <p className="text-slate-400 mt-1">Multi-tenant business platform</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8">
          {/* Step 1: Tenant selection */}
          {!selectedTenant ? (
            <>
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">Select your workspace</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Choose the company you want to sign in to</p>
              <div className="space-y-3">
                {TENANTS.map((tenant) => (
                  <button
                    key={tenant.id}
                    onClick={() => handleTenantSelect(tenant)}
                    className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-slate-200 dark:border-slate-600 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-slate-700 transition-all group"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                      style={{ backgroundColor: tenant.primaryColor }}
                    >
                      {tenant.logo}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-slate-800 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-400">{tenant.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{tenant.industry}</p>
                    </div>
                    <svg className="ml-auto w-4 h-4 text-slate-400 group-hover:text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Back button */}
              <button
                onClick={() => setSelectedTenant(null)}
                className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white mb-6 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to workspaces
              </button>

              {/* Tenant badge */}
              <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 dark:bg-slate-700 rounded-xl">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: selectedTenant.primaryColor }}
                >
                  {selectedTenant.logo}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white text-sm">{selectedTenant.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{selectedTenant.industry}</p>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">Sign in</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Enter your credentials to access the dashboard</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400 transition"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-400 transition"
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-700 dark:text-red-400">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-lg font-semibold text-white transition-all disabled:opacity-60"
                  style={{ backgroundColor: selectedTenant.primaryColor }}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in...
                    </span>
                  ) : 'Sign in'}
                </button>
              </form>

              {/* Demo credentials */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wide">Demo credentials</p>
                <div className="space-y-2">
                  {(DEMO_CREDENTIALS[selectedTenant.id] ?? []).map((cred) => (
                    <button
                      key={cred.email}
                      type="button"
                      onClick={() => fillDemo(cred)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors text-xs"
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-300">{cred.email}</span>
                      <span className="text-slate-400 dark:text-slate-500 ml-2">/ {cred.password}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
