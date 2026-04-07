import React, { useMemo, useState } from 'react';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardHeader from '../components/DashboardHeader';
import DashboardHome from '../components/DashboardHome';
import AIChatView from '../components/AIChatView';
import AgenticInput from '../components/AgenticInput';
import UpgradeModal from '../components/UpgradeModal';
import SettingsModal from '../components/SettingsModal';
import { useOrbitTheme } from '../hooks/useOrbitTheme';
import { useUser } from '../hooks/useUser';

const DashboardPage = () => {
  const { name: userName } = useUser();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeView, setActiveView] = useState('Dashboard');

  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      role: 'ai',
      content: `Hello ${userName}! I am synced with your workspace. What would you like to explore today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isAITyping, setIsAITyping] = useState(false);

  useOrbitTheme();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const handleQuerySubmit = (query) => {
    setActiveView('Chat');
    const newUserMsg = {
      id: Date.now(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatHistory((previous) => [...previous, newUserMsg]);

    setIsAITyping(true);
    setTimeout(() => {
      const newAIMsg = {
        id: Date.now() + 1,
        role: 'ai',
        content: `I've analyzed your request regarding **"${query}"**.\n\nHere are the key insights from your connected spaces:\n* **Status:** All signals are nominal.\n* **Action Item:** Review the new API routes.\n\nHere is a quick snippet to get you started:\n\`\`\`javascript\nconsole.log('MindOrbit AI successfully integrated!');\n\`\`\`\nLet me know if you need anything else!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatHistory((previous) => [...previous, newAIMsg]);
      setIsAITyping(false);
    }, 1500);
  };

  const isChatView = activeView === 'Chat' || activeView === 'AI Chat';
  const isDashboardView = activeView === 'Dashboard';

  return (
    <div className="flex h-screen overflow-hidden bg-dash-bg text-dash-text">
      <DashboardSidebar
        isCollapsed={isCollapsed}
        toggleSidebar={() => setIsCollapsed((collapsed) => !collapsed)}
        activeView={activeView}
        setActiveView={setActiveView}
        onUpgradeClick={() => setIsUpgradeOpen(true)}
      />

      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-dash-bg">
        <DashboardHeader
          toggleSidebar={() => setIsCollapsed((collapsed) => !collapsed)}
          currentView={isChatView ? 'MindOrbit AI' : activeView}
          onSettingsClick={() => setIsSettingsOpen(true)}
        />

        <section
          className={`min-h-0 flex-1 px-6 pt-6 ${isDashboardView ? 'overflow-y-auto pb-36' : isChatView ? 'overflow-hidden pb-28' : 'overflow-hidden pb-6'}`}
        >
          {isDashboardView ? (
            <DashboardHome greeting={greeting} userName={userName} />
          ) : isChatView ? (
            <AIChatView chatHistory={chatHistory} isTyping={isAITyping} />
          ) : (
            <div className="mt-[10vh] flex flex-col items-center text-center">
              <div className="rounded-3xl border border-dashed border-dash-border bg-dash-surface px-10 py-12 shadow-[var(--dash-card-shadow)]">
                <h1 className="text-[34px] font-semibold tracking-[-0.03em] text-dash-text">{activeView}</h1>
                <p className="mt-3 text-[15px] text-dash-muted-strong">This module is currently in orbit. Stay tuned.</p>
              </div>
            </div>
          )}
        </section>

        {isDashboardView && <AgenticInput onQuerySubmit={handleQuerySubmit} variant="overview" />}
        {isChatView && <AgenticInput onQuerySubmit={handleQuerySubmit} variant="chat" />}
      </main>

      <UpgradeModal isOpen={isUpgradeOpen} onClose={() => setIsUpgradeOpen(false)} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default DashboardPage;
