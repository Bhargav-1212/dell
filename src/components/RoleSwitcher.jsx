import React, { useContext, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const RoleSwitcher = () => {
  const { userRole, login } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Don't show switcher on landing page to keep it clean, unless desired. 
  // Let's show it on all pages, including landing page, but make it very subtle.
  const handleSwitch = (role) => {
    login(`${role}@hackos.ai`, role);
    setIsOpen(false);
    if (role === 'organizer') navigate('/organizer');
    else if (role === 'reviewer') navigate('/reviewer');
    else if (role === 'participant') navigate('/participant');
    else {
      navigate('/');
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-label-caps text-label-caps">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-3 bg-secondary-container text-white rounded-full border border-secondary/30 hover:bg-secondary-container/80 transition-all shadow-lg shadow-secondary-container/20 group"
          title="Switch User View"
        >
          <span className="material-symbols-outlined text-[20px] animate-pulse">refresh</span>
          <span>View Persona: <strong className="text-secondary font-bold uppercase">{userRole}</strong></span>
        </button>

        {isOpen && (
          <div className="absolute right-0 bottom-14 mb-2 w-56 bg-[#121212] border border-white/10 rounded-lg shadow-xl overflow-hidden py-1 z-50 transition-all duration-300">
            <div className="px-4 py-2 border-b border-white/5 text-[11px] text-on-surface-variant font-bold">
              SWITCH PERSONA
            </div>
            
            <button
              onClick={() => handleSwitch('organizer')}
              className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-on-surface text-[12px] flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">admin_panel_settings</span>
              Organizer View
            </button>

            <button
              onClick={() => handleSwitch('reviewer')}
              className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-on-surface text-[12px] flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">rate_review</span>
              Reviewer View
            </button>

            <button
              onClick={() => handleSwitch('participant')}
              className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-on-surface text-[12px] flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-tertiary">person</span>
              Participant View
            </button>

            <div className="border-t border-white/5 mt-1 pt-1">
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/');
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-on-surface-variant text-[12px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">home</span>
                Landing Page
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/login');
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-white/5 text-on-surface-variant text-[12px] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">login</span>
                Login Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
