import React, { useState } from 'react';
import { FiBell, FiMonitor, FiShield, FiUser, FiX } from 'react-icons/fi';
import { useUser } from '../hooks/useUser';

const TABS = [
  { id: 'Account', icon: FiUser },
  { id: 'Appearance', icon: FiMonitor },
  { id: 'Notifications', icon: FiBell },
  { id: 'Security', icon: FiShield },
];

const SettingsModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('Account');
  const { name, email } = useUser();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative flex max-h-[90vh] w-full max-w-[860px] overflow-hidden rounded-[28px] border border-dash-border bg-dash-surface text-dash-text shadow-[0_30px_80px_rgba(15,23,42,0.22)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full text-dash-muted transition hover:bg-dash-sidebar-hover hover:text-dash-text"
          onClick={onClose}
          aria-label="Close settings"
        >
          <FiX size={18} />
        </button>

        <aside className="w-[240px] shrink-0 border-r border-dash-border bg-dash-surface-soft px-5 py-8">
          <h3 className="px-3 text-[18px] font-semibold tracking-[-0.02em] text-dash-text">Settings</h3>
          <nav className="mt-6 space-y-2">
            {TABS.map(({ id, icon: Icon }) => {
              const isActive = activeTab === id;

              return (
                <button
                  key={id}
                  type="button"
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium transition ${
                    isActive
                      ? 'bg-dash-accent text-white shadow-[var(--dash-card-shadow)]'
                      : 'text-dash-muted-strong hover:bg-dash-sidebar-hover hover:text-dash-text'
                  }`}
                  onClick={() => setActiveTab(id)}
                >
                  <Icon size={17} />
                  <span>{id}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto px-8 py-10">
          {activeTab === 'Account' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-dash-text">Account Profile</h2>
                <p className="mt-2 text-[15px] text-dash-muted-strong">Update your personal information and email.</p>
              </div>

              <div className="space-y-5">
                <label className="block space-y-2">
                  <span className="text-[13px] font-semibold text-dash-muted-strong">Full Name</span>
                  <input
                    type="text"
                    defaultValue={name}
                    className="w-full rounded-xl border border-dash-border bg-dash-sidebar-hover px-4 py-3 text-[14px] text-dash-text outline-none transition focus:border-dash-accent"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="text-[13px] font-semibold text-dash-muted-strong">Email Address</span>
                  <input
                    type="email"
                    defaultValue={email}
                    className="w-full rounded-xl border border-dash-border bg-dash-sidebar-hover px-4 py-3 text-[14px] text-dash-text outline-none transition focus:border-dash-accent"
                  />
                </label>
              </div>

              <button
                type="button"
                className="rounded-xl bg-dash-accent px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-dash-accent-hover"
              >
                Save Changes
              </button>
            </div>
          )}

          {activeTab === 'Appearance' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-dash-text">Appearance</h2>
                <p className="mt-2 text-[15px] text-dash-muted-strong">Customize how MindOrbit looks on your device.</p>
              </div>

              <div className="rounded-2xl border border-dash-border bg-dash-sidebar-hover px-5 py-4 text-[14px] leading-6 text-dash-muted-strong">
                Theme preference is currently managed via your Profile Dropdown menu.
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-dash-text">Notifications</h2>
                <p className="mt-2 text-[15px] text-dash-muted-strong">Choose what alerts you want to receive.</p>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between rounded-2xl border border-dash-border bg-dash-sidebar-hover px-5 py-4">
                  <span className="text-[14px] font-medium text-dash-text">AI Signal Alerts</span>
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-dash-accent" />
                </label>
                <label className="flex items-center justify-between rounded-2xl border border-dash-border bg-dash-sidebar-hover px-5 py-4">
                  <span className="text-[14px] font-medium text-dash-text">Weekly Digest</span>
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-dash-accent" />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'Security' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-dash-text">Security</h2>
                <p className="mt-2 text-[15px] text-dash-muted-strong">Manage your password and 2FA settings.</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-dash-border bg-dash-surface px-4 py-3 text-[14px] font-semibold text-dash-text shadow-[var(--dash-card-shadow)] transition hover:bg-dash-sidebar-hover"
                >
                  Change Password
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-dash-border bg-dash-surface px-4 py-3 text-[14px] font-semibold text-dash-text shadow-[var(--dash-card-shadow)] transition hover:bg-dash-sidebar-hover"
                >
                  Enable Two-Factor Auth
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SettingsModal;

