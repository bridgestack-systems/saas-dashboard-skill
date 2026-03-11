import React, { useState } from 'react';
import { User, Mail, Building, Shield, Calendar, Edit2, Check, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { TENANTS } from '../utils/mockData';

const ROLE_INFO = {
  admin: {
    label: 'Administrator',
    description: 'Full access to all features including user management, billing, and system settings.',
    permissions: ['View all data', 'Edit all records', 'Delete records', 'Manage users', 'Access billing', 'Configure settings'],
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  },
  manager: {
    label: 'Manager',
    description: 'Can view and edit most data, manage customers and orders, but cannot manage users or billing.',
    permissions: ['View all data', 'Edit all records', 'Manage customers', 'Manage orders'],
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  },
  user: {
    label: 'Standard User',
    description: 'Read-only access to the dashboard, customers, and order information.',
    permissions: ['View all data'],
    color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
};

export default function UserProfile() {
  const { user, tenant } = useAuth();
  const { theme, toggleTheme } = useTenant();
  const [editingName, setEditingName] = useState(false);
  const [displayName, setDisplayName] = useState(user?.name ?? '');
  const [tempName, setTempName] = useState('');

  if (!user || !tenant) return null;

  const roleInfo = ROLE_INFO[user.role];

  const startEdit = () => {
    setTempName(displayName);
    setEditingName(true);
  };

  const saveEdit = () => {
    if (tempName.trim()) setDisplayName(tempName.trim());
    setEditingName(false);
  };

  const cancelEdit = () => setEditingName(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage your account settings and preferences</p>
      </div>

      {/* Profile card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-24 w-full" style={{ background: `linear-gradient(135deg, ${tenant.primaryColor}40, ${tenant.primaryColor}20)` }} />

        <div className="px-6 pb-6">
          {/* Avatar */}
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div
              className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-900 flex items-center justify-center text-white font-bold text-2xl shadow-lg"
              style={{ backgroundColor: tenant.primaryColor }}
            >
              {user.avatar}
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${roleInfo.color}`}>
              {roleInfo.label}
            </span>
          </div>

          {/* Name */}
          <div className="flex items-center gap-2 mb-1">
            {editingName ? (
              <>
                <input
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit(); }}
                  className="text-xl font-bold bg-transparent border-b-2 border-primary-400 text-slate-900 dark:text-white focus:outline-none px-0"
                  autoFocus
                />
                <button onClick={saveEdit} className="p-1 rounded text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"><Check className="w-4 h-4" /></button>
                <button onClick={cancelEdit} className="p-1 rounded text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-4 h-4" /></button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{displayName}</h2>
                <button onClick={startEdit} className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { icon: Mail, label: 'Email Address', value: user.email },
          { icon: Building, label: 'Company', value: tenant.name },
          { icon: Shield, label: 'Role', value: roleInfo.label },
          { icon: Calendar, label: 'Member Since', value: user.createdAt },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Role permissions */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Role & Permissions</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{roleInfo.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {roleInfo.permissions.map((perm) => (
            <div key={perm} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                <Check className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
              </div>
              {perm}
            </div>
          ))}
        </div>
      </div>

      {/* Theme + tenant switcher */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Preferences</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Appearance</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Switch between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              theme === 'dark' ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-700'
            }`}
            style={theme === 'dark' ? { backgroundColor: tenant.primaryColor } : {}}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* All tenants preview */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Platform Tenants</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">All workspaces available on this platform</p>
        <div className="space-y-3">
          {TENANTS.map((t) => (
            <div key={t.id} className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ backgroundColor: t.primaryColor }}
              >
                {t.logo}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.industry}</p>
              </div>
              {t.id === tenant.id && (
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${t.primaryColor}20`, color: t.primaryColor }}>
                  Current
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
