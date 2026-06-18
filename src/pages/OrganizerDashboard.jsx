import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const OrganizerDashboard = () => {
  const { registrations, biasAlerts, liveLogs } = useContext(AppContext);
  const navigate = useNavigate();

  // Helper to get initials
  const getInitials = (name) => {
    if (!name) return '??';
    const parts = name.split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <main className="flex-1 md:ml-64 p-margin-mobile md:p-margin-desktop bg-[#050505] w-full min-h-screen text-[#e5e2e1]">
      {/* Header */}
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight mb-2">Organizer Dashboard</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Live overview of event metrics and system alerts.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary"></span>
          </span>
          <span className="font-label-caps text-label-caps text-tertiary">Live System Status</span>
        </div>
      </header>

      {/* Metrics Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Metric 1 */}
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant">Total Registrations</span>
            <span className="material-symbols-outlined text-outline">group</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              {1397 + registrations.length}
            </span>
            <span className="font-body-sm text-body-sm text-tertiary">+12%</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant">Projects Submitted</span>
            <span className="material-symbols-outlined text-outline">folder_special</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">348</span>
            <span className="font-body-sm text-body-sm text-tertiary">+5%</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-32">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant">Evaluations Completion</span>
            <span className="material-symbols-outlined text-outline">rule</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">68%</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">avg</span>
          </div>
        </div>

        {/* Metric 4 (Alert State) */}
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-32 border-error/30 ambient-glow-red relative overflow-hidden">
          <div className="absolute inset-0 bg-error/5 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <span className="font-label-caps text-label-caps text-error">Active Bias Alerts</span>
            <span className="material-symbols-outlined text-error pulse-dot">warning</span>
          </div>
          <div className="flex items-baseline gap-2 relative z-10">
            <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-error">
              {biasAlerts.length}
            </span>
            <span className="font-body-sm text-body-sm text-error/70">critical</span>
          </div>
        </div>
      </section>

      {/* Main Layout Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Recent Registrations Table */}
        <section className="lg:col-span-8 glass-card rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-headline-md text-on-surface">Recent Registrations</h3>
            <button 
              onClick={() => navigate('/organizer/registrations')}
              className="font-label-caps text-label-caps text-primary hover:text-primary-container transition-colors flex items-center gap-1"
            >
              View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
          <div className="overflow-x-auto hide-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="py-3 font-label-caps text-label-caps text-on-surface-variant font-normal">Participant Name</th>
                  <th className="py-3 font-label-caps text-label-caps text-on-surface-variant font-normal">Primary Skills</th>
                  <th className="py-3 font-label-caps text-label-caps text-on-surface-variant font-normal">Experience</th>
                  <th className="py-3 font-label-caps text-label-caps text-on-surface-variant font-normal text-right">Status</th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm text-on-surface">
                {registrations.slice(0, 5).map((reg) => {
                  const isDup = reg.status === 'Flagged Duplicate';
                  return (
                    <tr 
                      key={reg.id}
                      onClick={() => navigate('/organizer/registrations')}
                      className={`border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer ${isDup ? 'bg-error/5' : ''}`}
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center font-bold ${isDup ? 'text-error' : 'text-primary'}`}>
                            {getInitials(reg.name)}
                          </div>
                          <span>{reg.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-on-surface-variant">{reg.skills.join(', ')}</td>
                      <td className="py-4 text-on-surface-variant">{reg.exp}</td>
                      <td className="py-4 text-right">
                        {isDup ? (
                          <span className="inline-flex items-center px-2 py-1 rounded bg-error-container text-on-error-container text-[11px] font-mono border border-error/20 gap-1">
                            <span className="material-symbols-outlined text-[12px]">flag</span> FLAG: DUP
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-highest text-on-surface text-[11px] font-mono border border-white/10">
                            {reg.status.toUpperCase()}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Column: Bias Alert Feed */}
        <section className="lg:col-span-4 glass-card rounded-xl p-6 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-fixed-dim">policy</span>
              Bias Alerts
            </h3>
          </div>
          <div className="flex flex-col gap-4 overflow-y-auto hide-scrollbar flex-grow pr-2">
            {biasAlerts.map((alert) => {
              const isHigh = alert.severity === 'High';
              const isMed = alert.severity === 'Medium';
              let severityClass = 'text-outline bg-outline/10';
              let borderIndicator = 'bg-outline';
              
              if (isHigh) {
                severityClass = 'text-error bg-error/10';
                borderIndicator = 'bg-error';
              } else if (isMed) {
                severityClass = 'text-secondary-fixed-dim bg-secondary-container/20';
                borderIndicator = 'bg-secondary-fixed-dim';
              }

              return (
                <div 
                  key={alert.id}
                  onClick={() => navigate('/organizer/bias')}
                  className="p-4 rounded-lg bg-surface-container-high border border-white/10 flex flex-col gap-2 relative overflow-hidden cursor-pointer hover:border-white/20 transition-all"
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${borderIndicator}`}></div>
                  <div className="flex justify-between items-start">
                    <span className={`font-label-caps text-label-caps px-2 py-0.5 rounded ${severityClass}`}>
                      {alert.severity} Severity
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px]">{alert.time}</span>
                  </div>
                  <p className="font-body-sm text-body-sm font-semibold text-on-surface">{alert.dimension}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px] leading-relaxed line-clamp-2">
                    {alert.details}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom: Live Activity Feed */}
      <section className="glass-card rounded-xl p-6 border-t border-white/10 bg-surface/50">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary pulse-dot">sensors</span>
          Live System Activity
        </h3>
        <div className="overflow-hidden h-32 relative">
          {/* Fade out gradients for smooth scroll effect */}
          <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#050505] to-transparent z-10"></div>
          <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-[#050505] to-transparent z-10"></div>
          <div className="flex flex-col gap-3 font-code text-code text-on-surface-variant h-full overflow-y-auto hide-scrollbar py-4">
            {liveLogs.map((log, index) => {
              let tagColor = 'bg-surface-container text-on-surface';
              if (log.color === 'primary') tagColor = 'bg-primary/10 text-primary';
              else if (log.color === 'secondary') tagColor = 'bg-secondary-container/20 text-secondary-fixed-dim';
              else if (log.color === 'error') tagColor = 'bg-error/10 text-error';
              else if (log.color === 'tertiary') tagColor = 'bg-tertiary/10 text-tertiary';

              return (
                <div key={index} className="flex items-center gap-4 transition-opacity duration-300">
                  <span className="text-tertiary">[{log.time}]</span>
                  <span className={`px-2 rounded ${tagColor}`}>{log.type}</span>
                  <span className="text-on-surface-variant">{log.content}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
