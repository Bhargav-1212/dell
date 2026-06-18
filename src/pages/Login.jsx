import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const Login = () => {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('organizer'); // Default to organizer for convenience
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email || `${role}@hackos.ai`, role);
    
    // Redirect to correct dashboard
    if (role === 'organizer') navigate('/organizer');
    else if (role === 'reviewer') navigate('/reviewer');
    else if (role === 'participant') navigate('/participant');
  };

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen flex items-center justify-center p-margin-mobile md:p-margin-desktop antialiased font-body-lg relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="w-full max-w-[420px] mx-auto z-10">
        {/* Glass Card */}
        <div className="glass-card rounded-xl p-8 shadow-[0_8px_32px_rgba(46,114,255,0.05)]">
          {/* Header Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 mb-4 rounded-lg bg-surface-container flex items-center justify-center border border-white/5 cursor-pointer" onClick={() => navigate('/')}>
              <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Access Console</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-center">
              Sign in to manage or submit hackathon projects.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Role Switcher */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">
                SYSTEM TARGET
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('organizer')}
                  className={`py-2 rounded font-body-sm text-body-sm border transition-all ${
                    role === 'organizer'
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'border-white/10 hover:bg-white/5 text-on-surface-variant'
                  }`}
                >
                  Organizer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('reviewer')}
                  className={`py-2 rounded font-body-sm text-body-sm border transition-all ${
                    role === 'reviewer'
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'border-white/10 hover:bg-white/5 text-on-surface-variant'
                  }`}
                >
                  Reviewer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('participant')}
                  className={`py-2 rounded font-body-sm text-body-sm border transition-all ${
                    role === 'participant'
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'border-white/10 hover:bg-white/5 text-on-surface-variant'
                  }`}
                >
                  Participant
                </button>
              </div>
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="email">
                Work Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'organizer' ? 'organizer@hackos.ai' : role === 'reviewer' ? 'reviewer@hackos.ai' : 'participant@hackos.ai'}
                  className="input-dark rounded-lg pl-10 pr-4 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="password">
                Security Key
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
                  key
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="input-dark rounded-lg pl-10 pr-10 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary w-full py-3.5 rounded-lg text-white font-label-caps text-label-caps hover:scale-[0.99] transition-all shadow-[0_4px_20px_rgba(46,114,255,0.2)] mt-2"
            >
              Sign In to Console
            </button>
          </form>

          {/* Bottom link */}
          <div className="mt-8 text-center">
            <span className="font-body-sm text-body-sm text-on-surface-variant">New operator? </span>
            <button
              onClick={() => navigate('/register')}
              className="text-primary hover:underline font-body-sm text-body-sm font-semibold"
            >
              Initialize Account
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
