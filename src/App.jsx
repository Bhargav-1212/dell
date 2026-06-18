import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import { SideNavBar } from './components/SideNavBar';
import { ParticipantHeader } from './components/ParticipantHeader';
import { RoleSwitcher } from './components/RoleSwitcher';

// Import Pages
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { OrganizerDashboard } from './pages/OrganizerDashboard';
import { ParticipantManagement } from './pages/ParticipantManagement';
import { ReviewerAssignment } from './pages/ReviewerAssignment';
import { BiasMonitor } from './pages/BiasMonitor';
import { ResultsLeaderboard } from './pages/ResultsLeaderboard';
import { ReviewerDashboard } from './pages/ReviewerDashboard';
import { ParticipantDashboard } from './pages/ParticipantDashboard';
import { ParticipantResults } from './pages/ParticipantResults';

// Layout for Organizer Pages
const OrganizerLayout = () => {
  const { userRole } = useContext(AppContext);
  // Redirect to login if user is not authorized or role is wrong
  if (userRole !== 'organizer') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-[#050505] text-[#e5e2e1] min-h-screen flex selection:bg-primary-container selection:text-on-primary-container antialiased font-body-lg">
      <SideNavBar />
      <div className="flex-grow">
        <Outlet />
      </div>
      <RoleSwitcher />
    </div>
  );
};

// Layout for Reviewer Pages
const ReviewerLayout = () => {
  const { userRole } = useContext(AppContext);
  if (userRole !== 'reviewer') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-[#050505] text-[#e5e2e1] min-h-screen flex selection:bg-primary-container selection:text-on-primary-container antialiased font-body-lg">
      <SideNavBar />
      <div className="flex-grow">
        <Outlet />
      </div>
      <RoleSwitcher />
    </div>
  );
};

// Layout for Participant Pages
const ParticipantLayout = () => {
  const { userRole } = useContext(AppContext);
  if (userRole !== 'participant') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-[#050505] text-[#e5e2e1] min-h-screen selection:bg-primary-container selection:text-on-primary-container antialiased font-body-lg">
      <ParticipantHeader />
      <div className="w-full">
        <Outlet />
      </div>
      <RoleSwitcher />
    </div>
  );
};

// Default Route Wrapper (shows RoleSwitcher on login/register/landing for convenience)
const DefaultLayout = () => {
  return (
    <>
      <Outlet />
      <RoleSwitcher />
    </>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Organizer Routes */}
          <Route path="/organizer" element={<OrganizerLayout />}>
            <Route index element={<OrganizerDashboard />} />
            <Route path="registrations" element={<ParticipantManagement />} />
            <Route path="assignments" element={<ReviewerAssignment />} />
            <Route path="bias" element={<BiasMonitor />} />
            <Route path="results" element={<ResultsLeaderboard />} />
          </Route>

          {/* Reviewer Routes */}
          <Route path="/reviewer" element={<ReviewerLayout />}>
            <Route index element={<ReviewerDashboard />} />
          </Route>

          {/* Participant Routes */}
          <Route path="/participant" element={<ParticipantLayout />}>
            <Route index element={<ParticipantDashboard />} />
            <Route path="results" element={<ParticipantResults />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
