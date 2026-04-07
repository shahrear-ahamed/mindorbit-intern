import React, { useState } from 'react';
import { FiBell, FiChevronDown, FiChevronRight, FiUsers } from 'react-icons/fi';
import ProfileCard from './ProfileCard';
import { useUser } from '../hooks/useUser';

const DashboardHeader = ({ toggleSidebar, currentView, onSettingsClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { name } = useUser();
  const activeLabel = currentView === 'Dashboard' ? 'Overview' : currentView;

  return (
    <header className="sticky top-0 z-30 flex h-[49px] items-center justify-between border-b border-dash-border bg-dash-surface px-6">
      <div className="flex min-w-0 items-center gap-3 text-[12px]">
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-dash-border bg-dash-accent-soft px-2.5 py-1 font-medium text-dash-text"
        >
          <span className="flex size-5 items-center justify-center rounded-md bg-dash-accent text-white">
            <FiUsers size={12} />
          </span>
          <span>Global Team</span>
          <FiChevronDown size={13} className="text-dash-muted" />
        </button>

        <span className="h-4 w-px bg-dash-border" />
        <span className="text-dash-muted-strong">Dashboard</span>
        <FiChevronRight size={13} className="text-dash-muted" />
        <span className="truncate font-semibold text-dash-text">{activeLabel}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="relative flex size-8 items-center justify-center rounded-full text-dash-muted-strong transition hover:bg-dash-sidebar-hover hover:text-dash-text"
          aria-label="Notifications"
        >
          <FiBell size={17} />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-dash-danger ring-2 ring-dash-surface" />
        </button>

        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full bg-transparent py-1 pl-1 pr-1.5 transition hover:bg-dash-sidebar-hover"
            onClick={() => setIsProfileOpen((open) => !open)}
          >
            <img
              src="https://i.pravatar.cc/150?u=alexrivera"
              alt="Profile"
              className="size-8 rounded-full border border-dash-border object-cover"
            />
            <span className="hidden text-[13px] font-semibold text-dash-text sm:block">{name}</span>
            <FiChevronDown size={14} className="hidden text-dash-muted sm:block" />
          </button>

          {isProfileOpen && <ProfileCard close={() => setIsProfileOpen(false)} onSettingsClick={onSettingsClick} />}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
