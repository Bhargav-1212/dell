import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../context/AppContext';

export const ReviewerDashboard = () => {
  const { assignments, setAssignments } = useContext(AppContext);

  // Reviewer local state for project queue
  const [projects, setProjects] = useState([
    { id: '1', title: 'NeuralNet Optimizer V2', team: 'Syntax Errors', desc: 'A lightweight framework for optimizing neural network inference on edge devices using dynamic quantization and layer pruning.', repo: 'github.com/syntax/nn-opt', demo: 'Demo Video', match: '98%', tags: ['ML/AI', 'Python'], status: 'ACTIVE', tech: 7, innov: 8, ux: 6, biz: 9, comment: '' },
    { id: '2', title: 'Decentralized Auth Flow', team: 'Block Heads', desc: 'A secure, post-quantum authorization protocol mapped on a decentralized consensus ledger.', repo: 'github.com/blockheads/auth', demo: 'Demo Link', match: '85%', tags: ['Security', 'Blockchain'], status: 'PENDING', tech: 5, innov: 5, ux: 5, biz: 5, comment: '' },
    { id: '3', title: 'Eco-Track Dashboard', team: 'Green Tech', desc: 'Carbon offset ledger dashboard for real-time monitoring of emission reduction targets.', repo: 'github.com/greentech/ecotrack', demo: 'Video Tour', match: '90%', tags: ['Analytics', 'React'], status: 'REVIEWED', tech: 8, innov: 8, ux: 9, biz: 8, comment: 'Excellent visual designs and well-modeled data.' }
  ]);

  const [activeProjId, setActiveProjId] = useState('1');
  const [conflict, setConflict] = useState(false);

  // Active project data helper
  const activeProj = useMemo(() => {
    return projects.find(p => p.id === activeProjId) || projects[0];
  }, [projects, activeProjId]);

  // Handle slider changes
  const handleScoreChange = (field, val) => {
    if (conflict) return;
    setProjects(prev => prev.map(p => 
      p.id === activeProjId ? { ...p, [field]: parseInt(val) } : p
    ));
  };

  const handleCommentChange = (val) => {
    if (conflict) return;
    setProjects(prev => prev.map(p => 
      p.id === activeProjId ? { ...p, comment: val } : p
    ));
  };

  // Calculate total score out of 40
  const totalScore = useMemo(() => {
    if (conflict) return 0;
    return (activeProj.tech || 0) + (activeProj.innov || 0) + (activeProj.ux || 0) + (activeProj.biz || 0);
  }, [activeProj, conflict]);

  // Progress metrics
  const reviewedCount = useMemo(() => {
    return projects.filter(p => p.status === 'REVIEWED').length;
  }, [projects]);

  const progressPercent = useMemo(() => {
    return Math.round((reviewedCount / projects.length) * 100);
  }, [reviewedCount, projects.length]);

  const handleSubmitEvaluation = () => {
    if (conflict) {
      alert('Conflict of Interest flagged. Submission skipped.');
      // Mark as reviewed with conflict
      setProjects(prev => prev.map(p => 
        p.id === activeProjId ? { ...p, status: 'REVIEWED', comment: 'COI FLAGGED' } : p
      ));
      // Move to next pending if any
      const nextPending = projects.find(p => p.id !== activeProjId && p.status !== 'REVIEWED');
      if (nextPending) setActiveProjId(nextPending.id);
      return;
    }

    alert(`Evaluation submitted for ${activeProj.title}! Score: ${totalScore}/40`);
    
    // Mark as reviewed
    setProjects(prev => prev.map(p => 
      p.id === activeProjId ? { ...p, status: 'REVIEWED' } : p
    ));

    // Also update assignments status globally if applicable
    setAssignments(prev => prev.map(asg => 
      asg.projectTitle.toLowerCase() === activeProj.title.toLowerCase()
        ? { ...asg, status: 'Evaluated', score: parseFloat((totalScore / 4).toFixed(1)) }
        : asg
    ));

    // Move to next pending project
    const nextPending = projects.find(p => p.id !== activeProjId && p.status !== 'REVIEWED');
    if (nextPending) {
      setActiveProjId(nextPending.id);
    }
  };

  const handleSaveDraft = () => {
    alert(`Draft saved for ${activeProj.title}`);
  };

  return (
    <main className="flex-1 md:ml-64 p-margin-mobile md:p-gutter min-h-screen flex flex-col text-[#e5e2e1] bg-[#050505] relative z-10 select-none">
      {/* Background ambient glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden hidden md:block">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] rounded-full bg-secondary-container/10 blur-[100px]"></div>
      </div>

      <div className="max-w-container-max mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter relative z-10 flex-1">
        {/* Left Panel: Project Queue */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Progress Header */}
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface">Queue Progress</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Review Cycle Alpha</p>
              </div>
              <div className="font-display-lg text-display-lg text-primary leading-none">
                {reviewedCount}<span className="text-[24px] text-on-surface-variant font-headline-md">/{projects.length}</span>
              </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden mt-2">
              <div 
                className="h-full bg-primary rounded-full relative transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-white/40"></div>
              </div>
            </div>
          </div>

          {/* Queue List */}
          <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden max-h-[500px] lg:max-h-none">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-surface-container/30">
              <h3 className="font-label-caps text-label-caps text-on-surface tracking-widest">Assigned Projects</h3>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] cursor-pointer hover:text-primary transition-colors">filter_list</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 flex flex-col gap-2">
              {projects.map((proj) => {
                const isActive = proj.id === activeProjId;
                const isReviewed = proj.status === 'REVIEWED';
                
                let cardClass = 'hover:bg-surface-container-high border-transparent';
                if (isActive) cardClass = 'bg-surface-container-high border-primary/30 ambient-glow';
                else if (isReviewed) cardClass = 'bg-surface-container-low border-white/5 opacity-60';

                return (
                  <div 
                    key={proj.id}
                    onClick={() => {
                      setActiveProjId(proj.id);
                      setConflict(false);
                    }}
                    className={`p-4 rounded-lg border relative overflow-hidden group cursor-pointer transition-all ${cardClass}`}
                  >
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>}
                    <div className="flex justify-between items-start mb-2">
                      <h4 className={`font-body-lg text-body-lg font-semibold truncate pr-2 transition-colors ${
                        isActive ? 'text-primary' : isReviewed ? 'line-through text-on-surface-variant/70' : 'text-on-surface group-hover:text-primary'
                      }`}>
                        {proj.title}
                      </h4>
                      <span className={`px-2 py-0.5 rounded-full font-label-caps text-[10px] border whitespace-nowrap ${
                        isReviewed 
                          ? 'bg-green-900/20 text-green-400 border-green-500/20' 
                          : isActive 
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-surface-container text-on-surface-variant border-white/10'
                      }`}>
                        {proj.status}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-3">Team: {proj.team}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {proj.tags.map((t, idx) => (
                        <span key={idx} className="px-2 py-1 rounded bg-[#121212] border border-white/5 text-on-surface-variant font-code text-[11px] flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px] text-tertiary">
                            {t === 'ML/AI' ? 'memory' : t === 'Security' ? 'security' : 'code'}
                          </span> 
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 border-t border-white/5 pt-3 mt-1">
                      <div className={`w-2 h-2 rounded-full ${isReviewed ? 'bg-green-400' : 'bg-green-400 animate-pulse'}`}></div>
                      <span className="font-label-caps text-label-caps text-on-surface-variant">Match: {proj.match}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel: Evaluation Form */}
        <div className="lg:col-span-8 flex flex-col h-full gap-4">
          {/* Project Info Banner */}
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at right, var(--tw-colors-primary-container) 0%, transparent 70%)' }}></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-surface tracking-tight">{activeProj.title}</h2>
                  <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 border border-white/10 transition-colors cursor-pointer" title="View Submission Details">
                    <span className="material-symbols-outlined text-[18px] text-primary">open_in_new</span>
                  </span>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">{activeProj.desc}</p>
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[16px]">link</span>
                    <a className="font-code text-code text-primary hover:underline" href={`https://${activeProj.repo}`} target="_blank" rel="noreferrer">{activeProj.repo}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-[16px]">play_circle</span>
                    <span className="font-code text-code text-primary hover:underline cursor-pointer">{activeProj.demo}</span>
                  </div>
                </div>
              </div>
              {/* AI Analysis Chip */}
              <div className="shrink-0 rounded-lg bg-secondary-container/10 border border-secondary-container/30 p-3 flex items-start gap-3 w-full md:w-auto relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <div>
                  <h4 className="font-label-caps text-label-caps text-secondary mb-1">AI Pre-Analysis</h4>
                  <p className="font-code text-[11px] text-on-surface-variant leading-tight">Code structure: Excellent<br/>Innovation score: High<br/>Plagiarism check: Clear</p>
                </div>
              </div>
            </div>
          </div>

          {/* Scoring Form */}
          <div className="glass-panel rounded-xl flex-grow p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Evaluation Rubric</h3>
              {/* Conflict of Interest Toggle */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors">Conflict of Interest</span>
                <div className="relative">
                  <input 
                    checked={conflict}
                    onChange={(e) => setConflict(e.target.checked)}
                    className="sr-only peer" 
                    type="checkbox"
                  />
                  <div className="w-10 h-5 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-surface after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-error/80 border border-white/10"></div>
                </div>
              </label>
            </div>

            {/* Rubrics Sliders */}
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 transition-opacity ${conflict ? 'opacity-30 pointer-events-none' : ''}`}>
              {/* Slider 1: Technical Complexity */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                  <div>
                    <label className="font-label-caps text-label-caps text-on-surface block">Technical Complexity</label>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">Architecture, efficiency, code quality</span>
                  </div>
                  <div className="font-code text-[18px] text-primary w-8 text-right font-bold">{activeProj.tech}</div>
                </div>
                <input 
                  type="range"
                  max="10" 
                  min="1" 
                  value={activeProj.tech || 5}
                  onChange={(e) => handleScoreChange('tech', e.target.value)}
                  className="w-full"
                />
                <div className="flex justify-between font-code text-[10px] text-on-surface-variant/50">
                  <span>Basic</span>
                  <span>Advanced</span>
                </div>
              </div>

              {/* Slider 2: Innovation */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                  <div>
                    <label className="font-label-caps text-label-caps text-on-surface block">Innovation &amp; Originality</label>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">Novelty, creativity of approach</span>
                  </div>
                  <div className="font-code text-[18px] text-primary w-8 text-right font-bold">{activeProj.innov}</div>
                </div>
                <input 
                  type="range"
                  max="10" 
                  min="1" 
                  value={activeProj.innov || 5}
                  onChange={(e) => handleScoreChange('innov', e.target.value)}
                  className="w-full"
                />
                <div className="flex justify-between font-code text-[10px] text-on-surface-variant/50">
                  <span>Derivative</span>
                  <span>Groundbreaking</span>
                </div>
              </div>

              {/* Slider 3: UI/UX Design */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                  <div>
                    <label className="font-label-caps text-label-caps text-on-surface block">UX &amp; Implementation</label>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">Usability, completeness, polish</span>
                  </div>
                  <div className="font-code text-[18px] text-primary w-8 text-right font-bold">{activeProj.ux}</div>
                </div>
                <input 
                  type="range"
                  max="10" 
                  min="1" 
                  value={activeProj.ux || 5}
                  onChange={(e) => handleScoreChange('ux', e.target.value)}
                  className="w-full"
                />
                <div className="flex justify-between font-code text-[10px] text-on-surface-variant/50">
                  <span>Clunky</span>
                  <span>Seamless</span>
                </div>
              </div>

              {/* Slider 4: Business Impact */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                  <div>
                    <label className="font-label-caps text-label-caps text-on-surface block">Business Impact</label>
                    <span className="font-body-sm text-[12px] text-on-surface-variant">Market fit, scalability, real-world use</span>
                  </div>
                  <div className="font-code text-[18px] text-primary w-8 text-right font-bold">{activeProj.biz}</div>
                </div>
                <input 
                  type="range"
                  max="10" 
                  min="1" 
                  value={activeProj.biz || 5}
                  onChange={(e) => handleScoreChange('biz', e.target.value)}
                  className="w-full"
                />
                <div className="flex justify-between font-code text-[10px] text-on-surface-variant/50">
                  <span>Niche</span>
                  <span>Scalable</span>
                </div>
              </div>
            </div>

            {/* Feedback Textarea */}
            <div className="flex flex-col gap-3 flex-1 mt-4">
              <label className="font-label-caps text-label-caps text-on-surface flex justify-between items-center">
                Constructive Feedback
                <span className="font-code text-[10px] text-on-surface-variant font-normal">Markdown supported</span>
              </label>
              <textarea 
                value={conflict ? 'COI FLAGGED - Cannot submit evaluation' : activeProj.comment}
                disabled={conflict}
                onChange={(e) => handleCommentChange(e.target.value)}
                className="w-full flex-grow min-h-[120px] bg-[#050505] border border-white/10 rounded-lg p-4 font-body-lg text-body-lg text-on-surface resize-none textarea-focus custom-scrollbar disabled:opacity-30" 
                placeholder="Detail your thoughts on the architecture, note any potential security vulnerabilities, and suggest areas for improvement..."
              />
            </div>

            {/* Submit Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
              <button 
                onClick={handleSaveDraft}
                disabled={conflict}
                className="px-4 py-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors font-label-caps text-label-caps disabled:opacity-30"
              >
                Save Draft
              </button>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end mr-4">
                  <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">Total Score</span>
                  <span className="font-code text-[20px] text-primary font-bold">
                    {totalScore}
                    <span className="text-on-surface-variant/50 text-[14px]">/40</span>
                  </span>
                </div>
                <button 
                  onClick={handleSubmitEvaluation}
                  className="px-8 py-3 bg-primary text-on-primary font-label-caps text-label-caps rounded-lg hover:bg-primary-fixed hover:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(179,197,255,0.25)] flex items-center gap-2 border-t border-white/40"
                >
                  {conflict ? 'Skip Project (COI)' : 'Submit Evaluation'}
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
