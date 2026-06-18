import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const ParticipantResults = () => {
  const { participantSubmission } = useContext(AppContext);

  // Extract evaluations score or fallback to mock values
  const hasEval = participantSubmission.evaluations && participantSubmission.evaluations.length > 0;
  const evaluation = hasEval ? participantSubmission.evaluations[0] : {
    tech: 8.8,
    innov: 9.5,
    ux: 9.0,
    biz: 9.4,
    comment: 'Your project demonstrated exceptional architectural foresight, particularly in its real-time data handling capabilities. Highly commendable performance.'
  };

  const finalScoreVal = parseFloat(((evaluation.tech + evaluation.innov + evaluation.ux + evaluation.biz) / 4).toFixed(1));

  const handleDownloadCertificate = () => {
    alert('Certificate of Participation downloaded successfully!');
  };

  const handleShareResults = () => {
    navigator.clipboard.writeText(`I ranked 2nd place at HackOS with an overall evaluation score of ${finalScoreVal}/10!`);
    alert('Results share link copied to clipboard!');
  };

  return (
    <main className="flex-1 md:ml-64 p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full text-[#e5e2e1] bg-[#050505] min-h-screen">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-2 text-on-surface-variant mb-2">
          <span className="font-label-caps text-label-caps">Hackathon 2026</span>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Final Results</span>
        </div>
        <h2 className="font-display-lg text-display-lg md:text-[64px] tracking-tighter text-on-surface mb-4">Project Evaluation</h2>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-high border border-white/10 font-label-caps text-label-caps text-on-surface">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            Published
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">Analyzed by NeuralScorer v2.1</span>
        </div>
      </div>

      {/* Top Section: Rank & Score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Rank Display (Highlight) */}
        <div className="glass-card rounded-xl p-8 flex flex-col items-center justify-center text-center ai-glow md:col-span-1 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-[50px] rounded-full"></div>
          <div className="mb-4 text-primary">
            <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>trophy</span>
          </div>
          <div className="font-label-caps text-label-caps text-on-surface-variant mb-2 tracking-widest uppercase">Global Rank</div>
          <div className="font-display-lg text-display-lg md:text-[80px] tracking-tighter rank-gradient leading-none mb-2">2<span className="text-display-lg-mobile text-on-surface-variant">nd</span></div>
          <div className="font-body-sm text-body-sm text-secondary px-3 py-1 bg-secondary-container/20 rounded-full border border-secondary/30 mt-4 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">arrow_upward</span>
            Top 3% of all submissions
          </div>
        </div>

        {/* Overall Score & Confidence */}
        <div className="glass-card rounded-xl p-8 flex flex-col justify-between md:col-span-2">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Overall Score</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display-lg text-display-lg text-on-surface">{finalScoreVal}</span>
                  <span className="font-headline-md text-headline-md text-on-surface-variant">/ 10</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Confidence Interval</div>
                <div className="font-code text-code text-primary">±0.15 (High)</div>
              </div>
            </div>
            <div className="w-full bg-surface-container-highest rounded-full h-3 mb-2 overflow-hidden border border-white/5">
              <div className="bg-primary h-3 rounded-full transition-all duration-500" style={{ width: `${finalScoreVal * 10}%` }}></div>
            </div>
            <div className="flex justify-between font-code text-[10px] text-on-surface-variant mt-2 opacity-60">
              <span>0.0</span>
              <span>Baseline (5.0)</span>
              <span>10.0</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
            <div>
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Peer Percentile</div>
              <div className="font-code text-code text-on-surface">98.5th</div>
            </div>
            <div>
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Review Time</div>
              <div className="font-code text-code text-on-surface">1.24s</div>
            </div>
            <div>
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">Model Version</div>
              <div className="font-code text-code text-on-surface">GPT-4-Eval</div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Score Breakdown (Bento Grid) */}
      <h3 className="font-headline-md text-headline-md text-on-surface mb-6 mt-12 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">analytics</span>
        Criterion Breakdown
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Innovation */}
        <div className="glass-card rounded-lg p-6 border-l-2 border-l-tertiary">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">lightbulb</span>
              <span className="font-headline-md text-body-lg font-semibold text-on-surface">Innovation &amp; Originality</span>
            </div>
            <span className="font-code text-code font-bold text-tertiary">{evaluation.innov}/10</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-tertiary h-2 rounded-full transition-all duration-1000" style={{ width: `${evaluation.innov * 10}%` }}></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Highly novel approach to the problem space. The architectural pattern diverges significantly from standard templates in a beneficial way.
          </p>
        </div>

        {/* Technical Execution */}
        <div className="glass-card rounded-lg p-6 border-l-2 border-l-primary">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">terminal</span>
              <span className="font-headline-md text-body-lg font-semibold text-on-surface">Technical Execution</span>
            </div>
            <span className="font-code text-code font-bold text-primary">{evaluation.tech}/10</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${evaluation.tech * 10}%` }}></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Solid implementation with clean abstractions. Minor performance bottlenecks noted in the data ingestion pipeline under load testing.
          </p>
        </div>

        {/* UI/UX */}
        <div className="glass-card rounded-lg p-6 border-l-2 border-l-secondary">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">design_services</span>
              <span className="font-headline-md text-body-lg font-semibold text-on-surface">User Experience</span>
            </div>
            <span className="font-code text-code font-bold text-secondary">{evaluation.ux}/10</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-secondary h-2 rounded-full transition-all duration-1000" style={{ width: `${evaluation.ux * 10}%` }}></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Intuitive interface design following established patterns. Accessibility compliance is strong, though color contrast in edge cases could improve.
          </p>
        </div>

        {/* Business Impact */}
        <div className="glass-card rounded-lg p-6 border-l-2 border-l-outline">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant">trending_up</span>
              <span className="font-headline-md text-body-lg font-semibold text-on-surface">Business Feasibility</span>
            </div>
            <span className="font-code text-code font-bold text-on-surface">{evaluation.biz}/10</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-outline h-2 rounded-full transition-all duration-1000" style={{ width: `${evaluation.biz * 10}%` }}></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Clear monetization strategy and strong product-market fit. The scalability model is particularly robust for enterprise deployment.
          </p>
        </div>
      </div>

      {/* Bottom Section: AI Feedback & Actions */}
      <div className="glass-card rounded-xl p-8 relative overflow-hidden mb-16 border border-secondary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-50 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-secondary animate-pulse">auto_awesome</span>
            <h4 className="font-label-caps text-label-caps text-secondary tracking-widest">Synthesis &amp; Recommendations</h4>
          </div>
          <p className="font-body-lg text-body-lg text-on-surface mb-8 leading-relaxed max-w-4xl">
            Your project, <strong>"{participantSubmission.projectTitle || 'NexusStream'}"</strong>, demonstrated exceptional architectural foresight, particularly in its real-time data handling capabilities. The judges and the automated analysis highlighted your innovative approach to decentralized state management, which scored in the top 1% of all submissions. To elevate this prototype to a production-ready system, focus on optimizing the memory overhead in the websocket layer and expanding the test coverage for edge-case failure modes. Overall, a highly commendable performance indicating strong engineering acumen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 border-t border-white/10 pt-6">
            <button 
              onClick={handleDownloadCertificate}
              className="bg-primary text-on-primary px-6 py-3 rounded-lg font-headline-md text-[14px] flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors border-t border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] animate-shimmer"
            >
              <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
              Download Certificate
            </button>
            <button 
              onClick={handleShareResults}
              className="bg-surface-container-high text-on-surface px-6 py-3 rounded-lg font-headline-md text-[14px] flex items-center justify-center gap-2 hover:bg-white/10 transition-colors border border-white/10"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
              Share Results
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
