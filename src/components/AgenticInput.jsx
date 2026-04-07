import React, { useState } from 'react';
import { FiCommand, FiSend } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const AgenticInput = ({ onQuerySubmit, variant = 'overview' }) => {
  const [query, setQuery] = useState('');
  const hasQuery = query.trim().length > 0;
  const isChatVariant = variant === 'chat';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (hasQuery) {
      onQuerySubmit(query);
      setQuery('');
    }
  };

  const wrapperClasses = isChatVariant
    ? 'pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2 border-t border-dash-border bg-dash-bg/96 px-6 py-4 backdrop-blur-sm'
    : 'pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 px-6';

  const formClasses = isChatVariant
    ? 'pointer-events-auto flex w-full max-w-[860px] items-center gap-3 rounded-[18px] border border-dash-border bg-dash-surface px-4 py-3 shadow-[var(--dash-floating-shadow)]'
    : 'pointer-events-auto flex w-full max-w-[558px] items-center gap-3 rounded-[18px] border border-dash-border bg-dash-surface px-4 py-3 shadow-[var(--dash-floating-shadow)]';

  const helperClasses = isChatVariant
    ? 'max-w-[860px] text-center text-[10px] text-dash-muted'
    : 'max-w-[558px] text-center text-[10px] text-dash-muted';

  return (
    <div className={wrapperClasses}>
      <form className={formClasses} onSubmit={handleSubmit}>
        <div className="flex shrink-0 items-center text-dash-accent">
          <HiSparkles className="text-[18px]" />
        </div>

        <input
          type="text"
          placeholder="Ask MindOrbit AI anything..."
          className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-dash-text outline-none placeholder:text-dash-muted"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1 rounded-[9px] border border-dash-border bg-dash-kbd px-2 py-1 text-[11px] font-medium text-dash-muted-strong sm:flex">
            <FiCommand size={11} />
            <span>K</span>
          </div>

          <button
            type="submit"
            className={`flex size-9 items-center justify-center rounded-[11px] text-white transition ${
              hasQuery ? 'bg-dash-accent hover:bg-dash-accent-hover' : 'cursor-default bg-dash-accent opacity-60'
            }`}
            disabled={!hasQuery}
            aria-label="Submit prompt"
          >
            <FiSend size={15} />
          </button>
        </div>
      </form>

      <p className={helperClasses}>AI can make mistakes. Before doing anything, review the answer.</p>
    </div>
  );
};

export default AgenticInput;
