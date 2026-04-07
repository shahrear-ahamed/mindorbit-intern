import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBarChart2,
  FiCheckSquare,
  FiCpu,
  FiFolder,
  FiGrid,
  FiHelpCircle,
  FiLayers,
  FiLogOut,
  FiMessageSquare,
  FiSettings,
  FiTarget,
  FiUsers,
  FiVideo,
  FiZap,
} from 'react-icons/fi';
import { IoRocketSharp } from 'react-icons/io5';
import UpgradeCard from './UpgradeCard';

const NavItem = ({ icon: Icon, label, active, onClick, collapsed }) => {
  const baseClasses = 'flex w-full items-center gap-3 rounded-[11px] px-3.5 py-2.5 text-left text-[14px] font-medium transition-colors';
  const stateClasses = active
    ? 'bg-dash-sidebar-active text-dash-accent'
    : 'text-dash-muted-strong hover:bg-dash-sidebar-hover hover:text-dash-text';

  return (
    <button
      type="button"
      className={`${baseClasses} ${stateClasses} ${collapsed ? 'justify-center px-0' : ''}`}
      onClick={onClick}
      title={collapsed ? label : undefined}
    >
      <Icon size={17} className="shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </button>
  );
};

const DashboardSidebar = ({ isCollapsed, activeView, setActiveView, toggleSidebar, onUpgradeClick }) => {
  const navigate = useNavigate();

  const mainNav = [
    { id: 'Dashboard', label: 'Dashboard', icon: FiGrid },
    { id: 'Chat', label: 'AI Chat', icon: FiMessageSquare },
    { id: 'Idea Hub', label: 'Idea Hub', icon: FiZap },
  ];

  const spacesNav = [
    { id: 'Team Chat', label: 'Team Chat', icon: FiMessageSquare },
    { id: 'Meeting', label: 'Meeting', icon: FiVideo },
    { id: 'Teams', label: 'Teams', icon: FiUsers },
    { id: 'Projects', label: 'Projects', icon: FiLayers },
    { id: 'Milestones', label: 'Milestones', icon: FiTarget },
    { id: 'Tasks', label: 'Tasks', icon: FiCheckSquare },
    { id: 'AI / Tools', label: 'AI / Tools', icon: FiCpu },
    { id: 'Files', label: 'Files', icon: FiFolder },
    { id: 'Analytics', label: 'Analytics', icon: FiBarChart2 },
    { id: 'Settings', label: 'Settings', icon: FiSettings },
  ];

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/log-in');
  };

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col border-r border-dash-border bg-dash-surface transition-[width] duration-300 ease-out ${
        isCollapsed ? 'w-16' : 'w-[196px]'
      }`}
    >
      <div className={`flex h-[49px] items-center gap-1.5 border-b border-dash-border ${isCollapsed ? 'px-3' : 'px-3'}`}>
        <div className="flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-dash-accent text-white">
          <IoRocketSharp size={13} />
        </div>

        {!isCollapsed && (
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <span className="truncate text-[17px] font-semibold tracking-[-0.03em] text-dash-text">MindOrbit</span>
            <span className="shrink-0 rounded-[5px] bg-dash-accent-soft px-1 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em] text-dash-accent">
              Pro
            </span>
          </div>
        )}

        <button
          type="button"
          className="ml-auto flex size-6 shrink-0 items-center justify-center rounded-md text-dash-muted-strong transition hover:bg-dash-sidebar-hover hover:text-dash-text"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-6">
          <div className="space-y-1.5">
            {!isCollapsed && (
              <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-dash-muted">Main</p>
            )}
            {mainNav.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeView === item.id}
                onClick={() => setActiveView(item.id)}
                collapsed={isCollapsed}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            {!isCollapsed && (
              <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-dash-muted">Space</p>
            )}
            {spacesNav.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeView === item.id}
                onClick={() => setActiveView(item.id)}
                collapsed={isCollapsed}
              />
            ))}
          </div>
        </div>
      </nav>

      <div className="border-t border-dash-border px-3 py-2.5">
        {!isCollapsed && <UpgradeCard onClick={onUpgradeClick} />}

        <button
          type="button"
          className={`mt-2 flex w-full items-center gap-3 rounded-[11px] px-3.5 py-2.5 text-left text-[14px] font-medium text-dash-muted-strong transition hover:bg-dash-sidebar-hover hover:text-dash-text ${
            isCollapsed ? 'justify-center px-0' : ''
          }`}
          title={isCollapsed ? 'Support' : undefined}
        >
          <FiHelpCircle size={17} className="shrink-0" />
          {!isCollapsed && <span>Support</span>}
        </button>

        <button
          type="button"
          className={`mt-1.5 flex w-full items-center gap-3 rounded-[11px] bg-dash-danger px-3.5 py-2.5 text-left text-[14px] font-semibold text-white transition hover:bg-[#db2222] ${
            isCollapsed ? 'justify-center px-0' : ''
          }`}
          onClick={handleLogout}
          title={isCollapsed ? 'Logout' : undefined}
        >
          <FiLogOut size={17} className="shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
