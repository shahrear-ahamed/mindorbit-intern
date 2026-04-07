import React from 'react';
import { FiCheck, FiX, FiZap } from 'react-icons/fi';

const FEATURES = [
  'Unlimited AI Agent Queries',
  'Real-time Team Collaboration',
  'Advanced Analytics & Reporting',
];

const UpgradeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-[460px] rounded-[28px] border border-dash-border bg-dash-surface px-8 py-10 text-center text-dash-text shadow-[0_30px_80px_rgba(15,23,42,0.22)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-dash-muted transition hover:bg-dash-sidebar-hover hover:text-dash-text"
          onClick={onClose}
          aria-label="Close upgrade modal"
        >
          <FiX size={18} />
        </button>

        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-dash-purple to-indigo-500 text-white shadow-[var(--dash-card-shadow)]">
          <FiZap size={28} />
        </div>

        <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-dash-text">Unlock Pro Capabilities</h2>
        <p className="mt-3 text-[15px] leading-7 text-dash-muted-strong">
          Take your productivity into deep space with advanced AI signals.
        </p>

        <div className="my-8 space-y-4 text-left">
          {FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-3 rounded-2xl border border-dash-border bg-dash-sidebar-hover px-4 py-3">
              <FiCheck className="shrink-0 text-dash-success" size={18} />
              <span className="text-[14px] font-medium text-dash-text">{feature}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="w-full rounded-2xl bg-dash-accent px-5 py-4 text-[15px] font-semibold text-white transition hover:bg-dash-accent-hover"
          onClick={() => {
            alert('Orbit Pro Checkout Initialized!');
            onClose();
          }}
        >
          Upgrade Now - $12/mo
        </button>
        <p className="mt-4 text-[12px] text-dash-muted">Cancel or downgrade at any time.</p>
      </div>
    </div>
  );
};

export default UpgradeModal;
