import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCommand, FiLogOut, FiMonitor, FiMoon, FiSettings, FiSliders, FiSun, FiUser } from 'react-icons/fi';
import { useOrbitTheme } from '../hooks/useOrbitTheme';
import { useUser } from '../hooks/useUser';

const ProfileCard = ({ close, onSettingsClick }) => {
  const { theme, setTheme } = useOrbitTheme();
  const { name, email } = useUser();
  const navigate = useNavigate();

  const handleOpenSettings = () => {
    onSettingsClick();
    close();
  };

  const handleLogout = () => {
    localStorage.removeItem('activeSession');
    localStorage.removeItem('registeredUser');
    localStorage.removeItem('isAuthenticated');
    navigate('/log-in');
  };

  const menuItemClasses =
    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-dash-muted-strong transition hover:bg-dash-sidebar-hover hover:text-dash-text';

  const themeOptions = [
    { id: 'light', label: 'Light', icon: FiSun },
    { id: 'dark', label: 'Dark', icon: FiMoon },
    { id: 'system', label: 'System', icon: FiMonitor },
  ];

  return (
    <div className="absolute right-0 top-full z-40 mt-3 w-[280px] overflow-hidden rounded-[20px] border border-dash-border bg-dash-surface shadow-[0_28px_60px_rgba(15,23,42,0.18)]">
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={`https://i.pravatar.cc/150?u=${name}`}
              alt={name}
              className="size-12 rounded-full object-cover ring-2 ring-white/80"
            />
            <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-dash-surface bg-dash-success"></span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-dash-text">{name}</p>
            <p className="truncate text-[12px] text-dash-muted-strong">{email}</p>
          </div>
        </div>

        <div className="-mx-4 my-4 border-t border-dash-border"></div>

        <nav className="space-y-1">
          <button type="button" className={menuItemClasses}>
            <FiUser size={18} />
            <span>Profile</span>
          </button>
          <button type="button" className={menuItemClasses} onClick={handleOpenSettings}>
            <FiSettings size={18} />
            <span>Account Settings</span>
          </button>
          <button type="button" className={menuItemClasses} onClick={handleOpenSettings}>
            <FiSliders size={18} />
            <span>Preferences</span>
          </button>
        </nav>

        <div className="-mx-4 my-4 border-t border-dash-border"></div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-dash-muted">Appearance</p>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-dash-sidebar-hover p-1">
            {themeOptions.map(({ id, label, icon: Icon }) => {
              const isActive = theme === id;

              return (
                <button
                  key={id}
                  type="button"
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[12px] font-semibold transition ${
                    isActive
                      ? 'bg-dash-surface text-dash-text shadow-[var(--dash-card-shadow)]'
                      : 'text-dash-muted-strong hover:bg-dash-surface hover:text-dash-text'
                  }`}
                  onClick={() => setTheme(id)}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="-mx-4 my-4 border-t border-dash-border"></div>

        <button type="button" className={menuItemClasses}>
          <FiCommand size={18} />
          <span>Keyboard Shortcuts</span>
          <span className="ml-auto rounded-md bg-dash-sidebar-hover px-2 py-1 text-[11px] font-semibold text-dash-muted-strong">Ctrl K</span>
        </button>

        <button
          type="button"
          className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-semibold text-dash-danger transition hover:bg-dash-sidebar-hover"
          onClick={handleLogout}
        >
          <FiLogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
