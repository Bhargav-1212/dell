import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const ParticipantHeader = () => {
  const { logout, currentUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-gutter w-full h-16 bg-surface/70 dark:bg-surface/70 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(46,114,255,0.15)]">
      <div className="flex items-center gap-8">
        <span onClick={() => navigate('/')} className="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary dark:text-primary cursor-pointer">
          HackOS
        </span>
        
        {/* Nav Links */}
        <div className="hidden md:flex gap-4">
          <NavLink
            to="/participant"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded font-label-caps text-label-caps transition-colors ${
                isActive
                  ? 'text-primary bg-primary/10 border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant hover:bg-white/5'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/participant/results"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded font-label-caps text-label-caps transition-colors ${
                isActive
                  ? 'text-primary bg-primary/10 border-b-2 border-primary font-bold'
                  : 'text-on-surface-variant hover:bg-white/5'
              }`
            }
          >
            My Results
          </NavLink>
        </div>
      </div>

      <div className="flex items-center gap-4 text-on-surface-variant dark:text-on-surface-variant">
        <button className="hover:bg-white/5 transition-colors p-2 rounded-full hover:scale-95 duration-150 relative">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            notifications
          </span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <button className="hover:bg-white/5 transition-colors p-2 rounded-full hover:scale-95 duration-150">
          <span className="material-symbols-outlined">bolt</span>
        </button>
        <button className="hover:bg-white/5 transition-colors p-2 rounded-full hover:scale-95 duration-150">
          <span className="material-symbols-outlined">settings</span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-white/10 pl-3">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[12px] text-on-surface font-semibold truncate max-w-[120px]">{currentUser?.name}</span>
            <span className="text-[10px] text-on-surface-variant/70 font-code truncate max-w-[120px]">{currentUser?.email}</span>
          </div>
          <div className="relative group cursor-pointer">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAe-5I7Rv8-z1fLmfXbeVhBVCbF0gM4twC0HMiOxjY-hZMETX7QHRWmRGPERYr-75cPM7F9PpU7rhXTGoBpt7wVx-7CC8qAdtODwIsDvcqyJOuBdhTS-ms6hMHG_ArVEL6nYpH9PIyrsNEqAhxn9UebkOdNzVLMZ-Zh65K1aJ3WyjDPDrrFMxWUYeMsrYKq0vqb3pu0VS2UI0HXgKqJhaZl95IneBRIDBFrQvQde2U0x9HodmhUOhj1VxFsvrZjPxagSPUBnpHCEE"
              />
            </div>
            {/* Simple dropdown menu on hover */}
            <div className="absolute right-0 mt-2 w-48 bg-[#121212] border border-white/10 rounded-lg shadow-xl py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 z-50">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-on-surface hover:bg-white/5 flex items-center gap-2 font-label-caps text-label-caps"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
