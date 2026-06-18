import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

export const ResultsLeaderboard = () => {
  const { leaderboard, setLeaderboard } = useContext(AppContext);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [calculating, setCalculating] = useState(false);

  const handleCalculate = () => {
    setCalculating(true);
    setTimeout(() => {
      // Simulate slightly updating scores to show calculations
      setLeaderboard(prev => 
        prev.map(item => {
          const delta = (Math.random() * 0.4 - 0.2);
          const finalScore = parseFloat(Math.min(10, Math.max(1, item.finalScore + delta)).toFixed(2));
          return { ...item, finalScore };
        }).sort((a, b) => b.finalScore - a.finalScore)
          .map((item, idx) => ({ ...item, rank: idx + 1 }))
      );
      setCalculating(false);
      alert('Final results calculated and verified!');
    }, 1500);
  };

  const handleViewFeedback = (team) => {
    setSelectedTeam(team);
    setShowModal(true);
  };

  const handleSendFeedback = () => {
    alert(`Feedback report successfully sent to team: ${selectedTeam?.teamName}!`);
    setShowModal(false);
  };

  return (
    <main className="flex-1 ml-0 md:ml-64 p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto pb-32 text-[#e5e2e1] bg-[#050505] min-h-screen">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="font-display-lg text-display-lg text-on-background">Results</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">
            Final judging tabulations and AI-generated feedback. Review before public announcement.
          </p>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm mr-2">
            <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></div>
            <span>{leaderboard.length}/{leaderboard.length} Projects Evaluated</span>
          </div>
          <button 
            onClick={handleCalculate}
            disabled={calculating}
            className="btn-primary font-label-caps text-label-caps py-2 px-6 rounded flex items-center gap-2 ambient-glow disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">
              {calculating ? 'hourglass_empty' : 'calculate'}
            </span>
            {calculating ? 'Calculating...' : 'Calculate Final Results'}
          </button>
        </div>
      </header>

      {/* Leaderboard Section */}
      <section className="glass-card rounded-xl overflow-hidden mb-12">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md text-on-background flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary">leaderboard</span>
            Leaderboard Preview
          </h2>
          <button 
            onClick={() => alert('Results announced publicly! Teams notified.')}
            className="btn-ghost font-label-caps text-label-caps py-2 px-4 rounded flex items-center gap-2 text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            Announce Results
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 font-label-caps text-label-caps text-on-surface-variant bg-surface-container-low/50">
                <th className="py-4 px-6 font-medium">Rank</th>
                <th className="py-4 px-6 font-medium">Team</th>
                <th className="py-4 px-6 font-medium">Project</th>
                <th className="py-4 px-6 font-medium text-right">Score</th>
                <th className="py-4 px-6 font-medium text-center">AI Confidence</th>
                <th className="py-4 px-6 font-medium">Feedback Preview</th>
                <th className="py-4 px-6 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm divide-y divide-white/5">
              {leaderboard.map((team) => {
                const isTop3 = team.rank <= 3;
                let rankBg = 'bg-surface-variant text-on-surface-variant';
                if (team.rank === 1) rankBg = 'bg-primary/20 text-primary';
                else if (team.rank === 2) rankBg = 'bg-on-surface-variant/20 text-on-surface';

                return (
                  <tr 
                    key={team.rank}
                    onClick={() => handleViewFeedback(team)}
                    className={`table-row-hover transition-colors cursor-pointer group ${isTop3 ? 'top-3-row' : ''}`}
                  >
                    <td className="py-4 px-6">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg ${rankBg}`}>
                        {team.rank}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-on-surface">{team.teamName}</td>
                    <td className="py-4 px-6 text-on-surface-variant">{team.title}</td>
                    <td className="py-4 px-6 text-right font-code text-code text-primary">{team.finalScore.toFixed(2)}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="ai-chip inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-label-caps tracking-wider">
                        <span className="material-symbols-outlined text-[12px]">auto_awesome</span>
                        {team.finalScore >= 9.0 ? 'High' : 'Med'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-on-surface-variant truncate max-w-[200px]">
                      Exceptional technical execution in {team.title}...
                    </td>
                    <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => handleViewFeedback(team)}
                        className="text-on-surface-variant group-hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined">visibility</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal Overlay */}
      {showModal && selectedTeam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-card w-full max-w-3xl rounded-xl shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-background flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">memory</span>
                  AI Evaluation Report
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Project: {selectedTeam.title} • Team: {selectedTeam.teamName}
                </p>
              </div>
              <button 
                className="text-on-surface-variant hover:text-white transition-colors" 
                onClick={() => setShowModal(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto font-body-lg text-body-lg text-on-surface-variant space-y-6">
              <div className="flex gap-4 mb-8">
                <div className="flex-1 bg-surface-container-low p-4 rounded border border-white/5 text-center">
                  <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Final Score</div>
                  <div className="font-display-lg text-display-lg text-primary">{selectedTeam.finalScore.toFixed(2)}</div>
                </div>
                <div className="flex-1 bg-surface-container-low p-4 rounded border border-white/5 text-center">
                  <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Technical / Design</div>
                  <div className="font-headline-md text-headline-md text-on-surface mt-2">{selectedTeam.tech} / {selectedTeam.ux}</div>
                </div>
                <div className="flex-1 bg-surface-container-low p-4 rounded border border-white/5 text-center">
                  <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Business / Innovation</div>
                  <div className="font-headline-md text-headline-md text-on-surface mt-2">{selectedTeam.biz} / {selectedTeam.innov}</div>
                </div>
              </div>
              <div>
                <h4 className="font-label-caps text-label-caps text-primary mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">thumb_up</span> Strengths
                </h4>
                <p className="mb-2">
                  The implementation is exceptionally clean and well-documented. The team demonstrated a deep understanding of domain problem heuristics, leading to a strong technical score of {selectedTeam.tech}/10.
                </p>
              </div>
              <div>
                <h4 className="font-label-caps text-label-caps text-error mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">build</span> Areas for Improvement
                </h4>
                <p className="mb-2">
                  Performance on low-power devices can be optimized further. Consider refining the asset processing pipelines to reduce bundle size and startup times.
                </p>
              </div>
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                <h4 className="font-label-caps text-label-caps text-secondary mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">psychology</span> AI Synthesized Feedback
                </h4>
                <p className="text-sm italic text-on-surface">
                  "A standout project that bridges the gap between complex engineering requirements and user interface ease. Highly viable for production rollout and future scaling."
                </p>
              </div>
            </div>
            {/* Modal Footer */}
            <div className="p-6 border-t border-white/5 flex justify-end gap-4 shrink-0 bg-surface-container-lowest/50 rounded-b-xl">
              <button 
                className="btn-ghost font-label-caps text-label-caps py-2 px-6 rounded" 
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
              <button 
                onClick={handleSendFeedback}
                className="btn-primary font-label-caps text-label-caps py-2 px-6 rounded flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                Send to Team
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
