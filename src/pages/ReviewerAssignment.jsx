import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

export const ReviewerAssignment = () => {
  const { assignments, setAssignments } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [runningEngine, setRunningEngine] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);

  // Reviewers list for manual override
  const reviewerOptions = ['Dr. Sarah Chen', 'Dr. J. Doe', 'Marcus Vance', 'A. Smith', 'R. Kumar', 'E. Lin'];

  // Pending projects list (for the left panel)
  const [pendingProjects, setPendingProjects] = useState([
    { id: 'PRJ-084', title: 'Quantum Entanglement Simulator', desc: 'A high-performance WebGL simulator for visualizing quantum states in real-time within browser environments.', tags: ['WebGL', 'Physics', 'Rust'], team: 'Team Void', status: 'Pending' },
    { id: 'PRJ-102', title: 'Neural Sync Interface', desc: 'Brain-computer interface dashboard for monitoring localized synaptic activity patterns.', tags: ['AI/ML', 'Healthcare'], team: 'Synapse Labs', status: 'Pending' },
    { id: 'PRJ-105', title: 'Decentralized Q-Key Distribution', desc: 'Quantum ledger network mapping with multi-agent consensus protocols.', tags: ['Cryptography', 'Blockchain'], team: 'Quantum Ledger', status: 'Pending' },
    { id: 'PRJ-108', title: 'Zero-Trust AI Agent Proxy', desc: 'Secure middleware for isolating LLM agent outputs before system execution.', tags: ['Security', 'AI/ML'], team: 'CyberShield', status: 'Pending' }
  ]);

  // Filter pending projects
  const filteredPending = pendingProjects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleRow = (id) => {
    if (expandedRow === id) {
      setExpandedRow(null);
    } else {
      setExpandedRow(id);
    }
  };

  const handleRunEngine = () => {
    setRunningEngine(true);
    setTimeout(() => {
      // Add first pending project to assignments
      if (pendingProjects.length > 0) {
        const proj = pendingProjects[0];
        const newAssignment = {
          id: String(assignments.length + 1),
          teamName: proj.team,
          projectTitle: proj.title,
          reviewer: 'Dr. Sarah Chen',
          category: 'Technical Complexity',
          status: 'Assigned',
          time: 'Just now',
          matchScore: 94,
          tags: proj.tags,
          projId: proj.id
        };
        setAssignments([newAssignment, ...assignments]);
        setPendingProjects(prev => prev.slice(1));
      }
      setRunningEngine(false);
    }, 1500);
  };

  const handleChangeReviewer = (assignmentId, currentReviewer) => {
    const currentIdx = reviewerOptions.indexOf(currentReviewer);
    const nextIdx = (currentIdx + 1) % reviewerOptions.length;
    const nextReviewer = reviewerOptions[nextIdx];
    
    setAssignments(prev => prev.map(a => 
      a.id === assignmentId ? { ...a, reviewer: nextReviewer, matchScore: Math.floor(Math.random() * 20) + 75 } : a
    ));
  };

  return (
    <main className="ml-0 md:ml-64 flex-grow h-screen overflow-hidden flex flex-col bg-[#050505] text-[#e5e2e1]">
      {/* Top Header Area */}
      <header className="h-20 border-b border-white/5 flex items-center justify-between px-gutter shrink-0 glass-card z-10 sticky top-0">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Reviewer Assignment</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">AI-driven reviewer matching based on expertise and conflict of interest.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-surface-container-high px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-primary ${runningEngine ? 'animate-spin' : 'pulse-dot'}`}></div>
            <span className="font-code text-code text-primary">
              {runningEngine ? 'Processing...' : 'System Ready'}
            </span>
          </div>
        </div>
      </header>

      {/* Two Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Project List */}
        <aside className="w-[350px] lg:w-[400px] border-r border-white/5 flex flex-col bg-surface-container-lowest/50 shrink-0">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-sm text-on-surface">Pending Projects</h3>
            <span className="bg-surface-container-high text-on-surface-variant font-code text-code px-2 py-1 rounded text-xs">
              {pendingProjects.length}
            </span>
          </div>
          <div className="p-4 border-b border-white/5">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm font-body-sm focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none text-on-surface placeholder-on-surface-variant/50" 
                placeholder="Filter projects..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
            {filteredPending.length === 0 ? (
              <div className="p-4 text-center text-xs text-on-surface-variant">No pending projects</div>
            ) : (
              filteredPending.map(proj => (
                <div 
                  key={proj.id}
                  onClick={handleRunEngine}
                  className="glass-card rounded-lg p-4 cursor-pointer hover:bg-white/5 transition-colors border-l-2 border-l-primary"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-headline-md text-headline-md text-sm text-on-surface leading-tight">{proj.title}</h4>
                    <span className="font-code text-code text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">{proj.id}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mb-3 line-clamp-2">{proj.desc}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {proj.tags.map((t, i) => (
                      <span key={i} className="px-2 py-1 bg-surface-container-high rounded text-[10px] font-label-caps text-label-caps text-on-surface-variant border border-white/5">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px] text-on-surface-variant">group</span>
                      <span className="font-body-sm text-body-sm text-xs text-on-surface-variant">{proj.team}</span>
                    </div>
                    <span className="text-xs text-tertiary flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">schedule</span> 
                      Pending
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Right Panel: Assignment Canvas */}
        <section className="flex-1 flex flex-col relative overflow-hidden">
          {/* Action Bar */}
          <div className="h-24 px-gutter border-b border-white/5 flex items-center justify-between bg-surface/50 z-10 shrink-0">
            <div>
              <h3 className="font-display-lg-mobile text-display-lg-mobile text-xl mb-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-gradient" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                AI Assignment Engine
              </h3>
              <p className="font-code text-code text-on-surface-variant text-xs flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">memory</span>
                Model: GPT-4-Optimization-v2.1
              </p>
            </div>
            <button 
              onClick={handleRunEngine}
              disabled={runningEngine}
              className="bg-primary text-on-primary px-6 py-3 rounded-lg font-headline-md text-headline-md text-sm flex items-center gap-2 hover:bg-primary-fixed transition-all ai-glow shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] disabled:opacity-50"
            >
              <span className="material-symbols-outlined">{runningEngine ? 'hourglass_empty' : 'play_arrow'}</span>
              {runningEngine ? 'Processing Assignment...' : 'Run Assignment Engine'}
            </button>
          </div>
          {/* Status Line */}
          <div className="px-gutter py-3 bg-primary/5 border-b border-primary/20 flex items-center gap-4 text-sm font-code text-code shrink-0 flex-wrap">
            <span className="text-primary flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">check_circle</span> Last run: Just now</span>
            <span className="w-px h-4 bg-white/20"></span>
            <span className="text-on-surface-variant">Optimized for: <span className="text-on-surface">Expertise Match (80%)</span>, <span className="text-on-surface">Load Balance (20%)</span></span>
            <span className="w-px h-4 bg-white/20"></span>
            <span className="text-tertiary">0 Conflicts Detected</span>
          </div>

          {/* Table Canvas */}
          <div className="flex-1 overflow-auto custom-scrollbar p-gutter">
            <div className="glass-card rounded-xl overflow-hidden border border-white/10">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-surface-container-high/50 font-label-caps text-label-caps text-on-surface-variant text-xs">
                <div className="col-span-3">Project</div>
                <div className="col-span-3">Assigned Reviewer</div>
                <div className="col-span-2">Match %</div>
                <div className="col-span-2">Workload</div>
                <div className="col-span-2 text-right">Conflict/Confidence</div>
              </div>
              {/* Table Body */}
              <div className="divide-y divide-white/5">
                {assignments.map((asg) => {
                  const isExpanded = expandedRow === asg.id;
                  const matchVal = asg.matchScore || (asg.id === '1' ? 94 : asg.id === '2' ? 88 : asg.id === '3' ? 82 : 85);
                  const workloadCount = asg.id === '1' ? 2 : asg.id === '2' ? 3 : asg.id === '3' ? 1 : 2;

                  return (
                    <div key={asg.id} className={isExpanded ? 'bg-white/[0.02]' : ''}>
                      <div 
                        onClick={() => toggleRow(asg.id)}
                        className="grid grid-cols-12 gap-4 p-4 items-center group hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <div className="col-span-3">
                          <div className="font-headline-md text-headline-md text-sm text-on-surface">{asg.projectTitle}</div>
                          <div className="font-code text-code text-xs text-on-surface-variant mt-1">PRJ-00{asg.id}</div>
                        </div>
                        <div className="col-span-3 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-white/10 overflow-hidden flex items-center justify-center">
                            <span className="material-symbols-outlined text-on-surface-variant">person</span>
                          </div>
                          <div>
                            <div className="font-body-lg text-body-lg text-sm text-on-surface">{asg.reviewer}</div>
                            <div className="font-code text-code text-xs text-secondary">{asg.category}</div>
                          </div>
                        </div>
                        <div className="col-span-2">
                          <div className="flex items-center gap-2">
                            <span className="font-code text-code text-sm text-primary">{matchVal}%</span>
                            <div className="flex-grow h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${matchVal}%` }}></div>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-2">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4].map((bar) => (
                              <div 
                                key={bar} 
                                className={`w-2 h-4 rounded-sm ${bar <= workloadCount ? 'bg-tertiary' : 'bg-surface-container-high'}`}
                              ></div>
                            ))}
                          </div>
                          <div className="font-code text-code text-[10px] text-on-surface-variant mt-1">{workloadCount}/4 Projects</div>
                        </div>
                        <div className="col-span-2 flex items-center justify-end gap-3" onClick={(e) => e.stopPropagation()}>
                          <span className="px-2 py-1 rounded bg-surface-container-high border border-white/10 text-xs font-code text-code text-on-surface-variant flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px] text-green-400">gpp_good</span> Pass
                          </span>
                          <span className="text-sm font-code text-code text-on-surface">0.98</span>
                          <button 
                            onClick={() => toggleRow(asg.id)}
                            className={`material-symbols-outlined text-on-surface-variant transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          >
                            expand_more
                          </button>
                        </div>
                      </div>

                      {/* Expanded Details / Override */}
                      {isExpanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-white/5 bg-surface-container-lowest/30">
                          <div className="grid grid-cols-3 gap-6">
                            <div className="col-span-2 border border-white/5 rounded-lg p-3 bg-surface-container-low">
                              <h5 className="font-label-caps text-label-caps text-xs text-on-surface-variant mb-2">AI Reasoning</h5>
                              <p className="font-body-sm text-body-sm text-xs text-on-surface leading-relaxed">
                                Strong alignment found between project categories and reviewer expertise in [{asg.category}]. No historical conflicts detected. Workload capacity allows for immediate assignment.
                              </p>
                            </div>
                            <div className="col-span-1 border border-white/5 rounded-lg p-3 bg-surface-container-low flex flex-col justify-between">
                              <h5 className="font-label-caps text-label-caps text-xs text-on-surface-variant mb-2">Manual Override</h5>
                              <button 
                                onClick={() => handleChangeReviewer(asg.id, asg.reviewer)}
                                className="w-full py-1.5 px-3 rounded bg-surface-container-high border border-white/10 hover:border-white/30 text-xs font-headline-md text-headline-md text-on-surface flex items-center justify-center gap-2 transition-colors"
                              >
                                <span className="material-symbols-outlined text-[16px]">swap_horiz</span> Change Reviewer
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
