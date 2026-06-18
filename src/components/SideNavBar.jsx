import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const SideNavBar = () => {
  const { userRole, logout, currentUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const organizerLinks = [
    { name: 'Dashboard', path: '/organizer', icon: 'dashboard' },
    { name: 'Registrations', path: '/organizer/registrations', icon: 'group' },
    { name: 'Assignments', path: '/organizer/assignments', icon: 'assignment_turned_in' },
    { name: 'Bias Monitor', path: '/organizer/bias', icon: 'analytics' },
    { name: 'Results', path: '/organizer/results', icon: 'emoji_events' }
  ];

  const reviewerLinks = [
    { name: 'Evaluation Queue', path: '/reviewer', icon: 'assignment_turned_in' }
  ];

  const links = userRole === 'reviewer' ? reviewerLinks : organizerLinks;

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex fixed left-0 top-0 h-full flex-col p-4 z-40 bg-surface-container-lowest dark:bg-surface-container-lowest text-primary dark:text-primary font-label-caps text-label-caps docked h-screen w-64 border-r border-white/5 transition-all duration-300 ease-in-out justify-between">
        <div>
          {/* Logo Section */}
          <div className="mb-8 flex items-center gap-3 px-4 pt-4">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-primary">terminal</span>
            </div>
            <div>
              <h1 className="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tighter" style={{ fontSize: '24px' }}>HackOS</h1>
              <p className="font-label-caps text-label-caps text-on-surface-variant opacity-70">AI Management</p>
            </div>
          </div>

          {/* Action Button */}
          {userRole === 'organizer' && (
            <button className="mb-8 w-full bg-[#0055d5] hover:bg-[#003fa4] text-white border-t border-white/20 py-3 rounded-DEFAULT transition-all shadow-[0_8px_32px_rgba(46,114,255,0.15)] flex items-center justify-center gap-2 font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Create Hackathon
            </button>
          )}

          {/* Nav Links */}
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded text-label-caps font-label-caps transition-all duration-300 ease-in-out ${
                      isActive
                        ? 'text-primary dark:text-primary font-bold bg-primary/10 border-r-4 border-primary'
                        : 'text-on-surface-variant dark:text-on-surface-variant hover:bg-white/5'
                    }`
                  }
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {link.icon}
                  </span>
                  <span>{link.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="space-y-2 pt-4 border-t border-white/5">
          <div className="px-4 py-2 flex flex-col gap-1">
            <div className="text-[11px] text-on-surface-variant truncate font-semibold">{currentUser?.name}</div>
            <div className="text-[10px] text-on-surface-variant/60 truncate font-code">{currentUser?.email}</div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 rounded text-on-surface-variant dark:text-on-surface-variant hover:bg-white/5 transition-all duration-300 ease-in-out w-full text-left"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Mobile Header and Drawer Navigation */}
      <header className="md:hidden sticky top-0 z-50 flex items-center justify-between px-gutter w-full h-16 bg-surface/70 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(46,114,255,0.15)]">
        <div className="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">HackOS</div>
        <div className="flex items-center gap-4">
          <button onClick={handleLogout} className="text-on-surface-variant hover:text-primary transition-colors p-1" title="Sign Out">
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </header>
    </>
  );
};
