import React, { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import { HiSparkles } from 'react-icons/hi';

const TypingIndicator = () => {
  return (
    <div className="flex max-w-[85%] items-start gap-4">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-dash-purple to-dash-accent text-white shadow-[var(--dash-card-shadow)]">
        <HiSparkles size={16} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-1 rounded-[18px] rounded-bl-md border border-dash-border bg-dash-surface px-5 py-4 shadow-[var(--dash-card-shadow)]">
          <span className="size-2 rounded-full bg-dash-muted animate-pulse"></span>
          <span className="size-2 rounded-full bg-dash-muted animate-pulse [animation-delay:150ms]"></span>
          <span className="size-2 rounded-full bg-dash-muted animate-pulse [animation-delay:300ms]"></span>
        </div>
        <p className="px-1 text-[11px] text-dash-muted">Thinking...</p>
      </div>
    </div>
  );
};

const AIChatView = ({ chatHistory, isTyping }) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  return (
    <div className="mx-auto flex h-full w-full max-w-[860px] flex-col">
      <header className="mb-6 border-b border-dash-border pb-5 text-center">
        <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-dash-text">MindOrbit Assistant</h2>
        <p className="mt-2 text-[14px] text-dash-muted-strong">Analyzing signals from your connected spaces...</p>
      </header>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto pb-28 pr-1">
        {chatHistory.map((message) => (
          <ChatMessage key={message.id} role={message.role} content={message.content} timestamp={message.timestamp} />
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={chatEndRef} className="h-5 shrink-0" />
      </div>
    </div>
  );
};

export default AIChatView;
