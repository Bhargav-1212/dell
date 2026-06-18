import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Roles: 'organizer' | 'participant' | 'reviewer' | 'landing'
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('hackos_role') || 'landing';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const role = localStorage.getItem('hackos_role') || 'landing';
    if (role === 'landing') return null;
    return {
      name: role === 'organizer' ? 'Dr. Sarah Lin (Organizer)' : role === 'reviewer' ? 'Dr. J. Doe (Reviewer)' : 'Alexei Kramarev (Participant)',
      email: role === 'organizer' ? 'sarah.lin@hackos.ai' : role === 'reviewer' ? 'jdoe@mit.edu' : 'alexei@mit.edu'
    };
  });

  // Simulated Database State
  const [registrations, setRegistrations] = useState([
    { id: '1042', name: 'Alex Mercer', email: 'alex.m@stanford.edu', skills: ['React', 'Python'], exp: 'Advanced', dupScore: 94, institution: 'Stanford Univ', time: '2h ago', status: 'Flagged Duplicate', duplicateWith: '0891' },
    { id: '1041', name: 'Sarah Chen', email: 'schen.dev@gmail.com', skills: ['Figma', 'UI/UX'], exp: 'Intermediate', dupScore: 12, institution: 'Independent', time: '5h ago', status: 'Clean' },
    { id: '1040', name: 'Alexei Kramarev', email: 'alexei@mit.edu', skills: ['Python', 'PyTorch', 'C++'], exp: 'Senior', dupScore: 8, institution: 'MIT', time: '6h ago', status: 'Clean' },
    { id: '1039', name: 'Maria Otero', email: 'maria@berkeley.edu', skills: ['UI/UX', 'Figma'], exp: 'Senior', dupScore: 15, institution: 'UC Berkeley', time: '1d ago', status: 'Clean' },
    { id: '1038', name: 'David Tran', email: 'david@gatech.edu', skills: ['Rust', 'WebAssembly'], exp: 'Mid-Level', dupScore: 5, institution: 'Georgia Tech', time: '2d ago', status: 'Clean' }
  ]);

  const [assignments, setAssignments] = useState([
    { id: '1', teamName: 'NeuroSync AI', projectTitle: 'Brain-Computer Interface Heuristics', reviewer: 'Dr. J. Doe', category: 'Technical Complexity', status: 'Assigned', time: '2h ago' },
    { id: '2', teamName: 'Quantum Ledger', projectTitle: 'Decentralized Q-Key Distribution', reviewer: 'A. Smith', category: 'Innovation', status: 'Assigned', time: '4h ago' },
    { id: '3', teamName: 'EcoSphere Hub', projectTitle: 'AI Carbon Offset Ledger', reviewer: 'R. Kumar', category: 'UX & Design', status: 'Evaluated', score: 8.4, time: '1d ago' },
    { id: '4', teamName: 'CyberShield', projectTitle: 'Zero-Trust AI Agent Proxy', reviewer: 'E. Lin', category: 'Business Viability', status: 'Evaluated', score: 9.1, time: '1d ago' }
  ]);

  const [biasAlerts, setBiasAlerts] = useState([
    { id: '1', severity: 'High', dimension: 'Gender Dimension Parity', details: 'Significant negative scoring bias detected against female-led teams in Technical Complexity category.', pValue: 'p < 0.01', effectSize: "-0.84 (Cohen's d)", time: '2m ago' },
    { id: '2', severity: 'Medium', dimension: 'Institutional Affiliation', details: 'Slight inflation in design scores for Ivy League affiliated projects.', pValue: 'p = 0.04', effectSize: 'Affected Projects: 12', time: '14m ago' },
    { id: '3', severity: 'Low', dimension: 'Experience Level Skew', details: 'Slight deviation in expected distribution of Junior vs Senior participants in Track B.', pValue: 'p = 0.12', effectSize: 'Normal range threshold', time: '1h ago' }
  ]);

  const [liveLogs, setLiveLogs] = useState([
    { time: '14:32:01', type: 'API_CALL', content: 'Evaluation webhook triggered for Project_ID: 8892', color: 'tertiary' },
    { time: '14:31:45', type: 'USER_AUTH', content: 'New session established via OAuth: GitHub (US-East)', color: 'primary' },
    { time: '14:31:12', type: 'DB_SYNC', content: 'Retry successful on index synchronization worker node 3', color: 'error' },
    { time: '14:30:55', type: 'SYS_METRIC', content: 'Memory threshold nominal across all active containers', color: 'on-surface' },
    { time: '14:29:10', type: 'ML_MODEL', content: 'Bias heuristic scan completed. 1 new flag raised.', color: 'secondary' }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, teamName: 'NeuroSync AI', title: 'Brain-Computer Interface Heuristics', tech: 9.6, innov: 9.4, ux: 8.8, biz: 9.0, finalScore: 9.25, status: 'Completed' },
    { rank: 2, teamName: 'Quantum Ledger', title: 'Decentralized Q-Key Distribution', tech: 9.2, innov: 9.5, ux: 8.5, biz: 8.7, finalScore: 9.02, status: 'Completed' },
    { rank: 3, teamName: 'CyberShield', title: 'Zero-Trust AI Agent Proxy', tech: 8.8, innov: 8.9, ux: 9.2, biz: 8.5, finalScore: 8.85, status: 'Completed' },
    { rank: 4, teamName: 'EcoSphere Hub', title: 'AI Carbon Offset Ledger', tech: 8.5, innov: 8.2, ux: 9.0, biz: 8.8, finalScore: 8.62, status: 'Completed' }
  ]);

  const [participantSubmission, setParticipantSubmission] = useState({
    teamName: 'EcoSphere Hub',
    projectTitle: 'AI Carbon Offset Ledger',
    description: 'A decentralized ledger mapping global carbon offsets in real-time using ML heuristics to classify carbon integrity.',
    repoUrl: 'github.com/ecosphere-hub/ledger',
    demoUrl: 'ecosphere.hackos.app',
    status: 'Submitted',
    submittedAt: '2026-06-18 12:00',
    evaluations: [
      { reviewer: 'R. Kumar', tech: 8.5, innov: 8.2, ux: 9.0, biz: 8.8, comment: 'Solid architecture and excellent execution on UI components. The ML heuristics show promise but need a larger training corpus.' }
    ]
  });

  // Simulated Reviewer Evaluation State
  const [reviewerEvaluation, setReviewerEvaluation] = useState({
    technical: 8.5,
    innovation: 9.0,
    ux: 7.5,
    business: 8.0,
    comment: ''
  });

  // Automatically switch role helper
  const login = (email, role) => {
    setUserRole(role);
    localStorage.setItem('hackos_role', role);
    setCurrentUser({
      name: role === 'organizer' ? 'Dr. Sarah Lin (Organizer)' : role === 'reviewer' ? 'Dr. J. Doe (Reviewer)' : 'Alexei Kramarev (Participant)',
      email: email
    });
  };

  const logout = () => {
    setUserRole('landing');
    localStorage.removeItem('hackos_role');
    setCurrentUser(null);
  };

  // Add random live logs simulation to feel "alive"
  useEffect(() => {
    if (userRole === 'landing') return;

    const interval = setInterval(() => {
      const types = ['API_CALL', 'USER_AUTH', 'DB_SYNC', 'SYS_METRIC', 'ML_MODEL'];
      const messages = [
        'Heuristic bias computation recalculating...',
        'Participant registry updated successfully.',
        'Review score verified on chain.',
        'WebSocket heartbeat nominal.',
        'Evaluation delta compiled for track A.'
      ];
      const colors = ['tertiary', 'primary', 'error', 'on-surface', 'secondary'];
      const randomIdx = Math.floor(Math.random() * types.length);
      
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      setLiveLogs(prev => [
        { time: timeStr, type: types[randomIdx], content: messages[randomIdx], color: colors[randomIdx] },
        ...prev.slice(0, 7)
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, [userRole]);

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        currentUser,
        login,
        logout,
        registrations,
        setRegistrations,
        assignments,
        setAssignments,
        biasAlerts,
        setBiasAlerts,
        liveLogs,
        setLiveLogs,
        leaderboard,
        setLeaderboard,
        participantSubmission,
        setParticipantSubmission,
        reviewerEvaluation,
        setReviewerEvaluation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
