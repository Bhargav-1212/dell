import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

export const ParticipantDashboard = () => {
  const { currentUser, participantSubmission, setParticipantSubmission } = useContext(AppContext);

  // Form states initialized to current submission or blank
  const [title, setTitle] = useState(participantSubmission.projectTitle || '');
  const [desc, setDesc] = useState(participantSubmission.description || '');
  const [stack, setStack] = useState('React, Python, Tailwind CSS');
  const [repo, setRepo] = useState(participantSubmission.repoUrl || '');

  // Team states
  const [hasTeam, setHasTeam] = useState(true);
  const [teamName, setTeamName] = useState('EcoSphere Hub');
  const [teamMembers, setTeamMembers] = useState([
    { name: 'Alexei Kramarev', email: 'alexei@mit.edu', role: 'Team Lead' },
    { name: 'Sarah Chen', email: 'schen.dev@gmail.com', role: 'Full Stack Dev' },
    { name: 'Maria Otero', email: 'maria@berkeley.edu', role: 'UI/UX Designer' }
  ]);

  // Notifications
  const [activities, setActivities] = useState([
    { id: '1', icon: 'check_circle', iconCol: 'text-tertiary', text: 'Registration confirmed. Welcome to the hackathon!', time: '2 hours ago' },
    { id: '2', icon: 'campaign', iconCol: 'text-primary', text: 'Opening ceremony begins in 24 hours. Check the schedule.', time: '5 hours ago' },
    { id: '3', icon: 'forum', iconCol: 'text-secondary', text: 'Join the official Discord server to find teammates.', time: '1 day ago' }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc || !repo) {
      alert('Please fill out all required fields.');
      return;
    }

    setParticipantSubmission(prev => ({
      ...prev,
      projectTitle: title,
      description: desc,
      repoUrl: repo,
      status: 'Submitted',
      submittedAt: new Date().toLocaleString()
    }));

    // Add activity log
    const newAct = {
      id: String(activities.length + 1),
      icon: 'cloud_done',
      iconCol: 'text-primary',
      text: `Project "${title}" submitted successfully for grading!`,
      time: 'Just now'
    };
    setActivities([newAct, ...activities]);
    alert('Project submitted successfully!');
  };

  const handleCreateTeam = () => {
    setHasTeam(true);
    setTeamName('EcoSphere Hub');
    setTeamMembers([
      { name: currentUser?.name || 'Alexei Kramarev', email: currentUser?.email || 'alexei@mit.edu', role: 'Team Lead' },
      { name: 'Sarah Chen', email: 'schen.dev@gmail.com', role: 'Developer' },
      { name: 'Maria Otero', email: 'maria@berkeley.edu', role: 'Designer' }
    ]);
  };

  const handleLeaveTeam = () => {
    if (window.confirm('Are you sure you want to leave the team?')) {
      setHasTeam(false);
    }
  };

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-[40px] flex flex-col gap-8 text-[#e5e2e1] bg-[#050505] min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-4">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">Participant Dashboard</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Manage your profile, team, and hackathon submissions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Profile & Project Submission Form */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Card 1: Registration Profile */}
          <div className="glass-card rounded-xl p-6 md:p-8 flex flex-col gap-6">
            <div className="flex justify-between items-start border-b border-white/5 pb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/20 bg-surface-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[32px] text-primary">person</span>
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">{currentUser?.name || 'Alexei Kramarev'}</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{currentUser?.email || 'alexei@mit.edu'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-[#050505] border border-white/10 px-3 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-tertiary pulse-dot"></div>
                <span className="font-label-caps text-label-caps text-tertiary tracking-widest">REGISTERED</span>
              </div>
            </div>
            <div>
              <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-3">TECHNICAL SKILLS</h3>
              <div className="flex flex-wrap gap-2">
                <span className="ai-chip px-3 py-1 rounded-full font-code text-code flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">terminal</span> Python
                </span>
                <span className="ai-chip px-3 py-1 rounded-full font-code text-code flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">terminal</span> PyTorch
                </span>
                <span className="ai-chip px-3 py-1 rounded-full font-code text-code flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">database</span> C++
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Project Submission Form */}
          <div className="glass-card rounded-xl p-6 md:p-8 flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">rocket_launch</span>
                Project Submission
              </h2>
              <div className="text-right">
                <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">DEADLINE</span>
                <span className="font-code text-code text-error flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">timer</span> 48:12:05
                </span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">PROJECT TITLE</label>
                <input 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none input-focus-glow transition-all" 
                  placeholder="Enter project name..." 
                  type="text"
                  required
                />
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">DESCRIPTION</label>
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none input-focus-glow transition-all min-h-[120px] resize-y" 
                  placeholder="Describe your project's problem and solution..."
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">TECH STACK</label>
                  <input 
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none input-focus-glow transition-all" 
                    placeholder="e.g. Python, React, OpenAI..." 
                    type="text"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">GITHUB REPOSITORY</label>
                  <input 
                    value={repo}
                    onChange={(e) => setRepo(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none input-focus-glow transition-all" 
                    placeholder="https://github.com/..." 
                    type="url"
                    required
                  />
                </div>
              </div>

              {participantSubmission.status === 'Submitted' && (
                <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined">done_all</span>
                  <span>Project submitted! Submitted at: {participantSubmission.submittedAt}</span>
                </div>
              )}

              <div className="mt-4 flex justify-end">
                <button 
                  type="submit"
                  className="btn-primary px-6 py-3 rounded-lg font-label-caps text-label-caps text-white flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
                  SUBMIT PROJECT
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Team & Notifications */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Card 2: Team */}
          {hasTeam ? (
            <div className="glass-card rounded-xl p-6 md:p-8 flex flex-col gap-4">
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div>
                  <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">TEAM NAME</span>
                  <h2 className="font-headline-md text-headline-md text-primary">{teamName}</h2>
                </div>
                <button 
                  onClick={handleLeaveTeam}
                  className="text-error hover:bg-error/10 border border-error/20 p-2 rounded transition-colors text-xs font-label-caps"
                >
                  Leave Team
                </button>
              </div>
              <div className="space-y-4">
                {teamMembers.map((member, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div>
                      <div className="font-semibold text-on-surface">{member.name}</div>
                      <div className="text-[11px] text-on-surface-variant font-code">{member.email}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-surface-container-high border border-white/5 text-[10px] text-secondary font-label-caps">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-xl p-6 md:p-8 flex flex-col items-center justify-center text-center min-h-[300px] gap-4">
              <div className="w-16 h-16 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-outline text-[32px]">group_add</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">No Team Yet</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Join an existing team or create a new one to collaborate.</p>
              <div className="flex flex-col w-full gap-3">
                <button 
                  onClick={handleCreateTeam}
                  className="btn-primary w-full py-3 rounded-lg font-label-caps text-label-caps text-white flex justify-center items-center gap-2"
                >
                  CREATE TEAM
                </button>
                <button 
                  onClick={handleCreateTeam}
                  className="btn-ghost w-full py-3 rounded-lg font-label-caps text-label-caps text-on-surface flex justify-center items-center gap-2"
                >
                  FIND A TEAM
                </button>
              </div>
            </div>
          )}

          {/* Card 4: Notifications List */}
          <div className="glass-card rounded-xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-[#0A0A0A]">
              <h2 className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-2 tracking-widest">
                <span className="material-symbols-outlined text-[16px]">notifications_active</span>
                ACTIVITY
              </h2>
            </div>
            <div className="flex flex-col">
              {activities.map((act) => (
                <div key={act.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-4 items-start">
                  <div className="mt-1">
                    <span className={`material-symbols-outlined ${act.iconCol}`}>{act.icon}</span>
                  </div>
                  <div>
                    <p className="font-body-sm text-body-sm text-on-surface">{act.text}</p>
                    <span className="font-code text-[11px] text-outline mt-1 block">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
