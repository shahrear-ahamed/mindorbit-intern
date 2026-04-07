import React from 'react';
import { HiSparkles } from 'react-icons/hi';
import ReactMarkdown from 'react-markdown';

const markdownComponents = {
  p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="mb-3 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-3 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="text-[14px] leading-6 text-dash-text">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-dash-text">{children}</strong>,
  code: ({ inline, children }) =>
    inline ? (
      <code className="rounded-md bg-dash-sidebar-hover px-1.5 py-0.5 font-mono text-[13px] text-dash-accent">{children}</code>
    ) : (
      <code className="font-mono text-[13px] text-slate-100">{children}</code>
    ),
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto rounded-xl border border-dash-border bg-slate-900 px-4 py-3 text-left">{children}</pre>
  ),
};

const ChatMessage = ({ role, content, timestamp }) => {
  const isAI = role === 'ai';

  return (
    <div className={`flex max-w-[85%] items-start gap-4 ${isAI ? 'self-start' : 'self-end flex-row-reverse'}`}>
      <div className="shrink-0">
        {isAI ? (
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-dash-purple to-dash-accent text-white shadow-[var(--dash-card-shadow)]">
            <HiSparkles size={16} />
          </div>
        ) : (
          <img
            src="https://i.pravatar.cc/150?u=alexrivera"
            alt="User"
            className="size-9 rounded-full border border-dash-border object-cover shadow-[var(--dash-card-shadow)]"
          />
        )}
      </div>

      <div className={`space-y-2 ${isAI ? '' : 'items-end text-right'}`}>
        <div
          className={`rounded-[18px] px-4 py-3 text-[14px] leading-6 shadow-[var(--dash-card-shadow)] ${
            isAI
              ? 'rounded-bl-md border border-dash-border bg-dash-surface text-dash-text'
              : 'rounded-br-md bg-dash-accent text-white'
          }`}
        >
          {isAI ? (
            <div className="text-left">
              <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
            </div>
          ) : (
            <p>{content}</p>
          )}
        </div>
        <p className="px-1 text-[11px] text-dash-muted">{timestamp}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
