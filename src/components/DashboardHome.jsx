import React from 'react';
import { FiCalendar, FiChevronRight, FiCreditCard, FiFile, FiSend } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const MetricBox = ({ label, value, meta }) => {
  return (
    <div className="flex min-h-[92px] flex-col justify-between rounded-[22px] border border-dash-border bg-dash-surface px-5 py-4 shadow-[var(--dash-card-shadow)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dash-muted">{label}</p>
      <div className="flex flex-wrap items-end gap-2">
        <span className="text-[24px] font-semibold leading-none tracking-[-0.04em] text-dash-text">{value}</span>
        {meta}
      </div>
    </div>
  );
};

const ProjectCard = ({ icon: Icon, iconBgClass, iconColorClass, title, description, progress, progressClass, updatedAt }) => {
  return (
    <article className="rounded-[22px] border border-dash-border bg-dash-surface p-5 shadow-[var(--dash-card-shadow)]">
      <div className={`mb-4 flex size-11 items-center justify-center rounded-[14px] ${iconBgClass} ${iconColorClass}`}>
        <Icon size={20} />
      </div>
      <h3 className="text-[15px] font-semibold text-dash-text">{title}</h3>
      <p className="mt-1.5 text-[13px] text-dash-muted-strong">{description}</p>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-dash-sidebar-hover">
        <div className={`h-full rounded-full ${progressClass}`} style={{ width: progress }}></div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.04em] text-dash-muted">
        <span>{progress} complete</span>
        <span>{updatedAt}</span>
      </div>
    </article>
  );
};

const ActivityItem = ({ avatarClassName, avatarContent, children, time }) => {
  return (
    <div className="flex items-start gap-3.5">
      <div className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarClassName}`}>
        {avatarContent}
      </div>
      <div className="space-y-1">
        <p className="text-[14px] leading-6 text-dash-muted-strong">{children}</p>
        <p className="text-[12px] text-dash-muted">{time}</p>
      </div>
    </div>
  );
};

const DashboardHome = ({ greeting, userName }) => {
  const sectionTitleClass = 'text-[16px] font-semibold tracking-[-0.02em] text-dash-text';
  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="space-y-1">
        <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-dash-text">{greeting}, {userName}</h1>
        <p className="text-[15px] text-dash-muted-strong">Today is {todayLabel}</p>
      </header>

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricBox
          label="Weekly Productivity"
          value="84%"
          meta={<span className="text-[12px] font-semibold text-dash-success">+12%</span>}
        />
        <MetricBox
          label="AI Credits Used"
          value="1,240"
          meta={<span className="text-[12px] font-semibold text-dash-muted">of 2,500</span>}
        />
        <MetricBox
          label="Active Tasks"
          value="18"
          meta={
            <span className="rounded-md bg-dash-warning-soft px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.04em] text-dash-warning">
              3 due today
            </span>
          }
        />
        <MetricBox
          label="Team Velocity"
          value="42 pts"
          meta={<span className="text-[12px] font-semibold text-dash-muted">+5</span>}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_226px]">
        <div className="space-y-6">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className={sectionTitleClass}>Recent Projects</h2>
              <a href="#" className="inline-flex items-center gap-1 text-[13px] font-semibold text-dash-accent transition hover:text-dash-accent-hover">
                View all <FiChevronRight size={14} />
              </a>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <ProjectCard
                icon={FiSend}
                iconBgClass="bg-dash-blue-soft"
                iconColorClass="text-dash-accent"
                title="Project Aurora"
                description="Internal branding overhaul"
                progress="75%"
                progressClass="bg-dash-accent"
                updatedAt="Updated 2H ago"
              />
              <ProjectCard
                icon={FiCreditCard}
                iconBgClass="bg-dash-purple-soft"
                iconColorClass="text-dash-purple"
                title="Financial Dashboard"
                description="Real-time revenue tracking"
                progress="50%"
                progressClass="bg-dash-purple"
                updatedAt="Updated 5H ago"
              />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className={sectionTitleClass}>Upcoming Milestones</h2>
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <article className="flex flex-wrap items-center gap-3 rounded-[22px] border border-dash-border bg-dash-surface px-4 py-4 shadow-[var(--dash-card-shadow)]">
                <span className="size-2.5 shrink-0 rounded-full bg-dash-success"></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-semibold text-dash-text">Social Campaign Assets</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-dash-muted-strong">
                    <FiFile size={12} />
                    Creative Team
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[12px] font-medium text-dash-muted-strong">
                  <span className="inline-flex items-center gap-1 rounded-md bg-dash-sidebar-hover px-2 py-1">
                    <FiCalendar size={12} />
                    Sep 15
                  </span>
                  <div className="flex items-center">
                    <span className="-mr-1.5 flex size-6 items-center justify-center rounded-full border-2 border-dash-surface bg-[#ffdfc9] text-[10px] font-semibold text-[#ff8f2f]">JS</span>
                    <span className="flex size-6 items-center justify-center rounded-full border-2 border-dash-surface bg-[#daf7d9] text-[10px] font-semibold text-[#2db96f]">AK</span>
                  </div>
                  <a href="#" className="inline-flex items-center gap-1 font-semibold text-dash-accent transition hover:text-dash-accent-hover">
                    View all <FiChevronRight size={13} />
                  </a>
                </div>
              </article>

              <article className="flex items-center gap-3 rounded-[22px] border border-dash-border bg-dash-surface px-4 py-4 shadow-[var(--dash-card-shadow)]">
                <span className="size-2.5 shrink-0 rounded-full bg-dash-accent"></span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[15px] font-semibold text-dash-text">Platform Updates</h3>
                  <p className="mt-1 text-[12px] text-dash-muted-strong">{'</>'} Dev Ops</p>
                </div>
              </article>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <a href="#" className="inline-flex items-center gap-1 text-[13px] font-semibold text-dash-accent transition hover:text-dash-accent-hover xl:ml-auto">
                View all <FiChevronRight size={14} />
              </a>
              <h2 className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.02em] text-dash-text">
                <HiSparkles className="text-dash-accent" />
                AI Suggestions
              </h2>
            </div>

            <div className="space-y-4">
              <article className="rounded-[22px] border border-dash-border bg-dash-accent-soft p-5 shadow-[var(--dash-card-shadow)]">
                <h3 className="text-[14px] font-semibold text-dash-accent">Summarize Project Aurora</h3>
                <p className="mt-2 text-[13px] leading-7 text-dash-muted-strong">
                  You have 12 new updates from the design team this morning.
                </p>
                <button
                  type="button"
                  className="mt-5 w-full rounded-xl border border-dash-generate-border bg-dash-generate px-4 py-2.5 text-[12px] font-semibold text-dash-generate-text transition hover:bg-dash-generate-hover"
                >
                  Generate Summary
                </button>
              </article>

              <article className="rounded-[22px] border border-dash-border bg-dash-surface p-5 shadow-[var(--dash-card-shadow)]">
                <h3 className="text-[14px] font-semibold text-dash-text">Fix 3 Overdue Tasks</h3>
                <p className="mt-2 text-[13px] leading-7 text-dash-muted-strong">
                  Priority tasks in "Security Audit" are past their deadline.
                </p>
                <button
                  type="button"
                  className="mt-5 w-full rounded-xl border border-dash-reschedule-border bg-dash-reschedule px-4 py-2.5 text-[12px] font-semibold text-dash-reschedule-text transition hover:bg-dash-reschedule-hover"
                >
                  Reschedule Now
                </button>
              </article>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className={sectionTitleClass}>Team Activity</h2>
            <div className="space-y-5">
              <ActivityItem avatarClassName="bg-dash-activity-green" avatarContent={<FiFile size={14} />} time="12 minutes ago">
                <>
                  <strong className="font-semibold text-dash-text">Sarah K.</strong> uploaded{' '}
                  <span className="font-medium text-dash-accent">Concept_Design_v2.fig</span> to Project Aurora.
                </>
              </ActivityItem>

              <ActivityItem avatarClassName="bg-dash-purple-soft text-dash-purple" avatarContent="MI" time="1 hour ago">
                <>
                  <strong className="font-semibold text-dash-text">Mike I.</strong> completed task{' '}
                  <em className="text-dash-text">"API Documentation Review"</em>
                </>
              </ActivityItem>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
