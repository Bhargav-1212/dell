import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../context/AppContext';

export const ParticipantManagement = () => {
  const { registrations, setRegistrations } = useContext(AppContext);
  
  // Filtering states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExp, setSelectedExp] = useState('All Experience');
  const [selectedStatus, setSelectedStatus] = useState('Status: All');
  const [selectedSkill, setSelectedSkill] = useState('All Skills');

  // Modal states
  const [selectedReg, setSelectedReg] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Pagination states (simulated)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Filtered registrations
  const filteredRegs = useMemo(() => {
    return registrations.filter(reg => {
      // Search term match
      const matchesSearch = 
        reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      
      // Experience match
      const matchesExp = selectedExp === 'All Experience' || reg.exp === selectedExp;

      // Status match
      const matchesStatus = 
        selectedStatus === 'Status: All' || 
        (selectedStatus === 'Clean' && reg.status === 'Clean') ||
        (selectedStatus === 'Flagged Duplicate' && reg.status === 'Flagged Duplicate');

      // Skill match
      const matchesSkill = 
        selectedSkill === 'All Skills' ||
        reg.skills.some(s => {
          if (selectedSkill === 'Frontend') return ['react', 'vue', 'angular', 'html', 'css', 'ui/ux', 'figma'].includes(s.toLowerCase());
          if (selectedSkill === 'Backend') return ['python', 'go', 'rust', 'c++', 'java', 'webassembly'].includes(s.toLowerCase());
          if (selectedSkill === 'AI/ML') return ['pytorch', 'tensorflow', 'python', 'ml', 'ai'].includes(s.toLowerCase());
          if (selectedSkill === 'Design') return ['figma', 'ui/ux', 'design'].includes(s.toLowerCase());
          return false;
        });

      return matchesSearch && matchesExp && matchesStatus && matchesSkill;
    });
  }, [registrations, searchTerm, selectedExp, selectedStatus, selectedSkill]);

  // Actions
  const handleReject = (id) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
    setShowModal(false);
  };

  const handleForceAccept = (id) => {
    setRegistrations(prev => prev.map(r => r.id === id ? { ...r, status: 'Clean', dupScore: 0 } : r));
    setShowModal(false);
  };

  const handleRowClick = (reg) => {
    setSelectedReg(reg);
    setShowModal(true);
  };

  return (
    <main className="flex-1 ml-0 md:ml-64 p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full text-[#e5e2e1] bg-[#050505] min-h-screen">
      {/* Header Section */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Participant Registrations</h2>
          <p className="text-on-surface-variant">Manage and review {1243 + registrations.length} total applicants for the Fall Hackathon.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => {
              const headers = 'ID,Name,Email,Skills,Experience,DupScore,Institution,Status\n';
              const rows = registrations.map(r => `${r.id},"${r.name}",${r.email},"${r.skills.join(';')}",${r.exp},${r.dupScore},"${r.institution}",${r.status}`).join('\n');
              const blob = new Blob([headers + rows], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.setAttribute('href', url);
              a.setAttribute('download', 'hackos_registrations.csv');
              a.click();
            }}
            className="px-4 py-2 bg-surface-container rounded-DEFAULT border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2 text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            Export CSV
          </button>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="glass-panel p-4 rounded-xl mb-6 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
          <input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-container-low border border-white/10 rounded-DEFAULT py-2 pl-10 pr-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-on-surface-variant/50" 
            placeholder="Search by name, email, or skill..." 
            type="text"
          />
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <select 
            value={selectedExp}
            onChange={(e) => setSelectedExp(e.target.value)}
            className="bg-surface-container-low border border-white/10 rounded-DEFAULT py-2 px-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary appearance-none pr-8 relative"
          >
            <option>All Experience</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
            <option>Senior</option>
          </select>
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-surface-container-low border border-white/10 rounded-DEFAULT py-2 px-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary appearance-none pr-8"
          >
            <option>Status: All</option>
            <option>Clean</option>
            <option>Flagged Duplicate</option>
          </select>
          <select 
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="bg-surface-container-low border border-white/10 rounded-DEFAULT py-2 px-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary appearance-none pr-8"
          >
            <option>All Skills</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>AI/ML</option>
            <option>Design</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-surface-container-low/50 font-label-caps text-label-caps text-on-surface-variant">
                <th className="py-4 px-6 font-semibold w-12">#</th>
                <th className="py-4 px-6 font-semibold">Participant</th>
                <th className="py-4 px-6 font-semibold hidden md:table-cell">Skills</th>
                <th className="py-4 px-6 font-semibold">Exp</th>
                <th className="py-4 px-6 font-semibold">Dup Score</th>
                <th className="py-4 px-6 font-semibold hidden lg:table-cell">Institution</th>
                <th className="py-4 px-6 font-semibold hidden sm:table-cell">Time</th>
                <th className="py-4 px-6 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="font-body-sm">
              {filteredRegs.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-on-surface-variant">
                    No registrations matching the selected filters.
                  </td>
                </tr>
              ) : (
                filteredRegs.map((reg) => {
                  const isDup = reg.status === 'Flagged Duplicate';
                  return (
                    <tr 
                      key={reg.id} 
                      className="border-b border-white/5 table-row-hover transition-colors group cursor-pointer" 
                      onClick={() => handleRowClick(reg)}
                    >
                      <td className="py-4 px-6 text-on-surface-variant font-code text-code">{reg.id}</td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-on-surface">{reg.name}</div>
                        <div className="text-on-surface-variant text-[12px] truncate max-w-[150px]">{reg.email}</div>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <div className="flex gap-2 flex-wrap">
                          {reg.skills.map((skill, i) => (
                            <span key={i} className="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary-container/30 text-[11px] font-mono">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 rounded-full bg-surface-container-high border border-white/10 text-on-surface text-[11px]">
                          {reg.exp}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {isDup ? (
                          <div className="flex items-center gap-2 text-error">
                            <span className="material-symbols-outlined text-[16px]">warning</span>
                            <span className="font-code font-semibold">{reg.dupScore}%</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-tertiary">
                            <span className="material-symbols-outlined text-[16px]">check_circle</span>
                            <span className="font-code text-on-surface-variant">{reg.dupScore}%</span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell text-on-surface-variant">{reg.institution}</td>
                      <td className="py-4 px-6 hidden sm:table-cell text-on-surface-variant text-[12px]">{reg.time}</td>
                      <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => handleRowClick(reg)}
                          className="text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-surface-container-lowest/50">
          <span className="text-on-surface-variant text-[12px]">
            Showing 1-{filteredRegs.length} of {filteredRegs.length}
          </span>
          <div className="flex gap-2">
            <button className="p-1 rounded bg-surface-container hover:bg-white/10 border border-white/5 text-on-surface-variant disabled:opacity-50" disabled={true}>
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="p-1 rounded bg-surface-container hover:bg-white/10 border border-white/5 text-on-surface" disabled={true}>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal Overlay */}
      {showModal && selectedReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          <div className="glass-panel w-full max-w-4xl rounded-xl ai-glow flex flex-col max-h-[90vh] overflow-hidden relative">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-start bg-surface-container-lowest/80">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-3">
                  {selectedReg.name}
                  {selectedReg.status === 'Flagged Duplicate' && (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-error/20 text-error border border-error/30 font-label-caps uppercase tracking-wider">Duplicate Warning</span>
                  )}
                </h3>
                <p className="text-on-surface-variant mt-1 text-[13px] font-code">ID: {selectedReg.id} • {selectedReg.email}</p>
              </div>
              <button 
                className="text-on-surface-variant hover:text-white transition-colors p-1" 
                onClick={() => setShowModal(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-1 space-y-6">
                  {/* AI Extraction */}
                  <div className="bg-surface-container rounded-lg p-4 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary-container to-primary"></div>
                    <h4 className="font-label-caps text-label-caps text-primary mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                      AI Extracted Profile
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <span className="text-on-surface-variant text-[11px] uppercase tracking-wider block mb-1">Classified Experience</span>
                        <div className="font-semibold text-on-surface">{selectedReg.exp} <span className="text-on-surface-variant font-normal text-[12px] ml-1">(92% confidence)</span></div>
                      </div>
                      <div>
                        <span className="text-on-surface-variant text-[11px] uppercase tracking-wider block mb-2">Primary Skills</span>
                        <div className="space-y-2">
                          {selectedReg.skills.map((skill, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="px-2 py-1 rounded bg-secondary-container/20 text-secondary border border-secondary-container/30 text-[11px] font-mono">{skill}</span>
                              <span className="text-on-surface-variant text-[11px] font-code">{index === 0 ? '98%' : index === 1 ? '85%' : '70%'}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Raw Input */}
                  <div>
                    <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-2">Raw Application Text</h4>
                    <div className="bg-[#050505] rounded-lg p-3 border border-white/5 font-code text-code text-on-surface-variant/80 h-32 overflow-y-auto">
                      "I am a student at {selectedReg.institution || 'university'}. I've built multiple projects using {selectedReg.skills.join(', ')}. I'm excited to participate and collaborate with other developers."
                    </div>
                  </div>
                </div>

                {/* Right Column: Analysis */}
                <div className="lg:col-span-2 space-y-4">
                  {selectedReg.status === 'Flagged Duplicate' ? (
                    <>
                      <h4 className="font-label-caps text-label-caps text-error flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">policy</span>
                        Duplicate Analysis Report
                      </h4>
                      <div className="bg-error/5 border border-error/20 rounded-lg p-4">
                        <p className="text-on-surface text-[13px] mb-4">
                          High probability match detected with an existing registration. System flagged potential attempt to bypass beginner-tier quota.
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-[13px]">
                          {/* Current */}
                          <div className="space-y-2">
                            <div className="text-on-surface-variant border-b border-white/10 pb-2 mb-2 font-semibold">Current Record (ID: {selectedReg.id})</div>
                            <div className="grid grid-cols-[80px_1fr] gap-2">
                              <span className="text-on-surface-variant">Name:</span> <span className="text-on-surface bg-error/20 px-1 rounded">{selectedReg.name}</span>
                              <span className="text-on-surface-variant">Email:</span> <span className="text-on-surface truncate">{selectedReg.email}</span>
                              <span className="text-on-surface-variant">Exp:</span> <span className="text-on-surface">{selectedReg.exp}</span>
                            </div>
                          </div>
                          {/* Existing */}
                          <div className="space-y-2">
                            <div className="text-on-surface-variant border-b border-white/10 pb-2 mb-2 font-semibold">Existing Record (ID: {selectedReg.duplicateWith || '0891'})</div>
                            <div className="grid grid-cols-[80px_1fr] gap-2">
                              <span className="text-on-surface-variant">Name:</span> <span className="text-on-surface bg-error/20 px-1 rounded">Alexander Mercer</span>
                              <span className="text-on-surface-variant">Email:</span> <span className="text-on-surface truncate">amercer@gmail.com</span>
                              <span className="text-on-surface-variant">Exp:</span> <span className="text-on-surface">Beginner</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-surface-container-low border border-white/5 rounded-lg p-4 flex gap-4 mt-6">
                        <div className="w-12 h-12 rounded-full border-2 border-error flex items-center justify-center bg-error/10 shrink-0">
                          <span className="font-code font-bold text-error">{selectedReg.dupScore}%</span>
                        </div>
                        <div>
                          <h5 className="text-on-surface font-semibold text-[14px]">Overall Similarity Score</h5>
                          <p className="text-on-surface-variant text-[12px] mt-1">IP address match and linguistic fingerprinting indicate high likelihood of same author despite differing email providers.</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <h4 className="font-label-caps text-label-caps text-primary flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        Application Verification Profile
                      </h4>
                      <div className="bg-surface-container rounded-lg p-4 border border-white/5 text-[13px] space-y-4">
                        <p className="text-on-surface">
                          This registration shows no critical anomalies. Linguistic signature and IP footprint are unique.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-on-surface-variant text-[11px] block">Linguistic Uniqueness</span>
                            <span className="font-semibold text-tertiary">98.4% (Highly Unique)</span>
                          </div>
                          <div>
                            <span className="text-on-surface-variant text-[11px] block">IP Cluster Reputation</span>
                            <span className="font-semibold text-tertiary">Clean / Residential</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-surface-container-low border border-white/5 rounded-lg p-4 flex gap-4 mt-6">
                        <div className="w-12 h-12 rounded-full border-2 border-tertiary flex items-center justify-center bg-tertiary/10 shrink-0">
                          <span className="font-code font-bold text-tertiary">{selectedReg.dupScore}%</span>
                        </div>
                        <div>
                          <h5 className="text-on-surface font-semibold text-[14px]">Duplicate Similarity Index</h5>
                          <p className="text-on-surface-variant text-[12px] mt-1">Linguistic analysis confirms this applicant's text signature does not overlap with any active entries in database.</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-surface-container-lowest/80 flex justify-end gap-3">
              <button 
                className="px-4 py-2 bg-transparent hover:bg-white/5 border border-white/10 rounded-DEFAULT text-on-surface transition-colors" 
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
              {selectedReg.status === 'Flagged Duplicate' && (
                <>
                  <button 
                    onClick={() => handleReject(selectedReg.id)}
                    className="px-4 py-2 bg-error hover:bg-error/80 text-on-error rounded-DEFAULT font-semibold transition-colors shadow-lg"
                  >
                    Reject Application
                  </button>
                  <button 
                    onClick={() => handleForceAccept(selectedReg.id)}
                    className="px-4 py-2 bg-surface-container hover:bg-white/10 border border-white/10 rounded-DEFAULT text-on-surface transition-colors"
                  >
                    Force Accept
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
