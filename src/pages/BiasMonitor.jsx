import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

export const BiasMonitor = () => {
  const { biasAlerts, setBiasAlerts } = useContext(AppContext);
  const [selectedDimension, setSelectedDimension] = useState('Gender');

  // Reviewer variance data
  const [reviewers, setReviewers] = useState([
    { name: 'Dr. J. Doe', code: 'JD', avgScore: '4.2', deviation: '+2.1', count: 24, status: 'Flagged' },
    { name: 'A. Smith', code: 'AS', avgScore: '2.8', deviation: '-1.4', count: 18, status: 'Watch' },
    { name: 'R. Kumar', code: 'RK', avgScore: '3.5', deviation: '+0.2', count: 30, status: 'Normal' },
    { name: 'E. Lin', code: 'EL', avgScore: '3.4', deviation: '-0.1', count: 22, status: 'Normal' }
  ]);

  // Chart values based on selected dimension
  const chartValues = {
    Gender: {
      primary: [60, 75, 50, 80],
      secondary: [45, 70, 55, 65],
      labels: ['Male-Led (Avg)', 'Female-Led (Avg)']
    },
    Institution: {
      primary: [90, 85, 80, 88],
      secondary: [65, 60, 70, 68],
      labels: ['Ivy League (Avg)', 'Non-Ivy (Avg)']
    },
    Experience: {
      primary: [50, 60, 70, 75],
      secondary: [85, 80, 75, 70],
      labels: ['Junior (Avg)', 'Senior (Avg)']
    }
  };

  const currentChart = chartValues[selectedDimension] || chartValues.Gender;

  const handleMitigate = (id) => {
    // Simulate mitigating an alert (remove or change severity)
    setBiasAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <main className="ml-0 md:ml-64 flex-1 p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full space-y-10 text-[#e5e2e1] bg-[#050505] min-h-screen">
      {/* Header Section */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">Bias Monitor</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Real-time evaluation parity analysis.</p>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <button 
              onClick={() => alert('Bias Report PDF exported successfully!')}
              className="flex items-center space-x-2 px-4 py-2 glass-card rounded-DEFAULT font-label-caps text-label-caps text-on-surface hover:bg-white/5 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span>Export Report</span>
            </button>
            <div className="ai-chip flex items-center space-x-2 px-3 py-1.5 rounded-full font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-sm">temp_preferences_custom</span>
              <span>Auto-mitigation Active</span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-xl flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Total Evaluations</span>
              <span className="material-symbols-outlined text-outline">grading</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-headline-md text-headline-md text-on-surface">1,248</span>
              <span className="font-body-sm text-body-sm text-tertiary">+12%</span>
            </div>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Reviewers Completed</span>
              <span className="material-symbols-outlined text-outline">group</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-headline-md text-headline-md text-on-surface">42 / 50</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">84%</span>
            </div>
            <div className="w-full bg-surface-container-highest h-1 mt-3 rounded-full overflow-hidden">
              <div className="bg-primary h-full" style={{ width: '84%' }}></div>
            </div>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col justify-between border-error/30">
            <div className="flex justify-between items-start mb-4">
              <span className="font-label-caps text-label-caps text-error uppercase">Active Bias Alerts</span>
              <span className="material-symbols-outlined text-error">warning</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-headline-md text-headline-md text-error">{biasAlerts.length}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Requires attention</span>
            </div>
          </div>
        </div>
      </section>

      {/* Split Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Alerts list */}
        <section className="lg:col-span-5 space-y-4">
          <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase">Algorithmic Detection</h3>
          {biasAlerts.length === 0 ? (
            <div className="glass-card p-6 rounded-lg text-center text-on-surface-variant">
              No active bias alerts detected. Parity metrics are nominal.
            </div>
          ) : (
            biasAlerts.map((alert) => {
              const isHigh = alert.severity === 'High';
              const isMed = alert.severity === 'Medium';
              const borderCol = isHigh ? 'border-l-error' : isMed ? 'border-l-secondary-fixed-dim' : 'border-l-outline';
              const textCol = isHigh ? 'text-error' : isMed ? 'text-secondary-fixed-dim' : 'text-outline';
              
              return (
                <div key={alert.id} className={`glass-card p-5 rounded-lg border-l-4 ${borderCol} transition-all`}>
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${isHigh ? 'bg-error animate-pulse' : isMed ? 'bg-secondary-fixed-dim' : 'bg-outline'}`}></span>
                      <span className={`font-label-caps text-label-caps ${textCol}`}>{alert.severity} Severity</span>
                    </div>
                    <span className="font-code text-code text-on-surface-variant">{alert.pValue}</span>
                  </div>
                  <h4 className="font-body-lg text-body-lg text-on-surface font-semibold mb-1">{alert.dimension}</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">{alert.details}</p>
                  <div className="flex justify-between items-center border-t border-white/5 pt-3">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Effect Size: {alert.effectSize}</span>
                    <button 
                      onClick={() => {
                        if (alert.dimension.includes('Gender')) setSelectedDimension('Gender');
                        else if (alert.dimension.includes('Institution')) setSelectedDimension('Institution');
                        else if (alert.dimension.includes('Experience')) setSelectedDimension('Experience');
                        alert(`Auto-mitigation applied to adjust weights in ${alert.dimension}`);
                        handleMitigate(alert.id);
                      }}
                      className="font-label-caps text-label-caps text-primary hover:text-primary-fixed transition-colors"
                    >
                      Mitigate Bias
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </section>

        {/* Right Column: Outliers table */}
        <section className="lg:col-span-7">
          <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase">Reviewer Variance</h3>
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm border-collapse">
                <thead className="bg-surface-container-highest/50 border-b border-white/10 font-label-caps text-label-caps text-on-surface-variant uppercase">
                  <tr>
                    <th className="px-4 py-3 font-normal">Reviewer</th>
                    <th className="px-4 py-3 font-normal">Avg Score</th>
                    <th className="px-4 py-3 font-normal">Deviation (σ)</th>
                    <th className="px-4 py-3 font-normal">Count</th>
                    <th className="px-4 py-3 font-normal text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-on-surface">
                  {reviewers.map((rev, i) => {
                    const isFlagged = rev.status === 'Flagged';
                    const isWatch = rev.status === 'Watch';
                    
                    return (
                      <tr 
                        key={i} 
                        className="table-row-hover transition-colors cursor-pointer"
                        onClick={() => {
                          alert(`Reviewer ${rev.name} evaluation profile details loaded.`);
                        }}
                      >
                        <td className="px-4 py-3 flex items-center space-x-3">
                          <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center font-code text-[10px] text-primary">{rev.code}</div>
                          <span>{rev.name}</span>
                        </td>
                        <td className="px-4 py-3 font-code">{rev.avgScore}</td>
                        <td className={`px-4 py-3 font-code ${isFlagged ? 'text-error' : isWatch ? 'text-tertiary' : 'text-on-surface-variant'}`}>{rev.deviation}</td>
                        <td className="px-4 py-3">{rev.count}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`px-2 py-1 rounded-DEFAULT font-label-caps text-[10px] ${
                            isFlagged ? 'bg-error/10 text-error' : isWatch ? 'bg-tertiary/10 text-tertiary' : 'bg-white/5 text-on-surface-variant'
                          }`}>
                            {rev.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Chart Area */}
      <section className="glass-card p-6 rounded-xl w-full h-80 flex flex-col relative overflow-hidden">
        <div className="flex justify-between items-center mb-6 z-10">
          <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase">Score Distribution by Dimension</h3>
          <div className="flex space-x-2">
            <select 
              value={selectedDimension}
              onChange={(e) => setSelectedDimension(e.target.value)}
              className="bg-surface-container border border-white/10 rounded text-xs text-on-surface py-1 px-3 focus:outline-none"
            >
              <option value="Gender">Dimension: Gender</option>
              <option value="Institution">Dimension: Institution</option>
              <option value="Experience">Dimension: Experience</option>
            </select>
          </div>
        </div>

        {/* Score distribution native bars */}
        <div className="flex-1 flex items-end justify-between px-4 space-x-2 z-10 border-b border-l border-white/10 pb-2 pl-2">
          {currentChart.primary.map((val, idx) => {
            const secondaryVal = currentChart.secondary[idx];
            return (
              <div key={idx} className="flex items-end space-x-2 w-full h-full justify-center">
                {/* Bar 1 */}
                <div 
                  className="w-8 bg-primary/45 rounded-t-sm border-t border-primary relative group transition-all duration-500 ease-out"
                  style={{ height: `${val}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface p-1 rounded border border-white/10 text-xs opacity-0 group-hover:opacity-100 transition-opacity z-20 font-code">
                    {(val / 10).toFixed(1)}
                  </div>
                </div>
                {/* Bar 2 */}
                <div 
                  className="w-8 bg-tertiary/45 rounded-t-sm border-t border-tertiary relative group transition-all duration-500 ease-out"
                  style={{ height: `${secondaryVal}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface p-1 rounded border border-white/10 text-xs opacity-0 group-hover:opacity-100 transition-opacity z-20 font-code">
                    {(secondaryVal / 10).toFixed(1)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between px-4 mt-2 text-xs text-on-surface-variant font-code z-10 pl-6">
          <span className="w-full text-center">Tech</span>
          <span className="w-full text-center">Design</span>
          <span className="w-full text-center">Business</span>
          <span className="w-full text-center">Impact</span>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-4 z-10 text-xs font-code text-on-surface-variant">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-primary border border-primary/50 inline-block"></span>
            <span>{currentChart.labels[0]}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-tertiary border border-tertiary/50 inline-block"></span>
            <span>{currentChart.labels[1]}</span>
          </div>
        </div>

        {/* Radial ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-surface/0 to-surface/0 pointer-events-none"></div>
      </section>
    </main>
  );
};
