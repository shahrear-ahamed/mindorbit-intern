import React from 'react';
import { FiZap } from 'react-icons/fi';

const UpgradeCard = ({ onClick }) => {
  return (
    <div className="overflow-hidden rounded-[15px] border border-dash-border bg-dash-accent-soft px-3 py-2.5 shadow-[var(--dash-card-shadow)]">
      <div className="mb-1.5 flex size-6.5 items-center justify-center rounded-[8px] bg-dash-accent text-white">
        <FiZap size={13} />
      </div>

      <div className="space-y-0.5">
        <p className="text-[12px] font-semibold text-dash-text">Unlock Pro</p>
        <p className="text-[10px] leading-[1rem] text-dash-muted-strong">
          Get unlimited AI credits and advanced workspace tools.
        </p>
      </div>

      <button
        type="button"
        className="mt-2 w-full rounded-[9px] bg-dash-accent px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-dash-accent-hover"
        onClick={onClick}
      >
        Upgrade Now
      </button>
    </div>
  );
};

export default UpgradeCard;
