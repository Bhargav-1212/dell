import React from 'react';
import { useNavigate } from 'react-router-dom';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen flex flex-col relative overflow-x-hidden selection:bg-primary/30 selection:text-primary-fixed bg-grid-pattern font-body-lg">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-gutter w-full h-16 bg-surface/70 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(46,114,255,0.15)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="material-symbols-outlined text-primary text-lg">terminal</span>
          </div>
          <span className="font-display-lg-mobile text-display-lg-mobile tracking-tighter text-primary">
            HackOS
          </span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/login')}
            className="text-on-surface-variant hover:text-white transition-colors font-label-caps text-label-caps"
          >
            Log In
          </button>
          <button 
            onClick={() => navigate('/register')}
            className="bg-[#0055d5] hover:bg-[#003fa4] text-white border-t border-white/20 py-2 px-4 rounded-DEFAULT font-label-caps text-label-caps transition-all"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop py-[80px] md:py-[120px] max-w-4xl mx-auto text-center gap-8 z-10 relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="flex flex-col gap-4">
          <div className="ai-chip inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-label-caps text-label-caps mx-auto">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span>The AI-Enabled Hackathon OS</span>
          </div>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-gradient leading-none tracking-tighter">
            Automate & Scale Your Next Hackathon
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            HackOS is the modern operating system that automates project evaluations, monitors evaluator bias in real-time, and handles registrations with absolute precision.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-[#0055d5] hover:bg-[#003fa4] text-white font-headline-md text-headline-md rounded-lg transition-all duration-200 shadow-[0_8px_32px_rgba(46,114,255,0.15)] flex items-center justify-center gap-2 group"
          >
            <span>Launch Console</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-transparent border border-white/10 hover:bg-white/5 text-on-surface font-headline-md text-headline-md rounded-lg transition-all"
          >
            Register Profile
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full text-left">
          <div className="glass-card p-6 rounded-xl flex flex-col gap-3">
            <span className="material-symbols-outlined text-primary text-[28px]">auto_awesome_motion</span>
            <h3 className="font-headline-md text-headline-md text-on-surface">Auto-Evaluations</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              System algorithms parse repository commits, technical stacks, and outputs for reviewer review.
            </p>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col gap-3">
            <span className="material-symbols-outlined text-secondary text-[28px]">analytics</span>
            <h3 className="font-headline-md text-headline-md text-on-surface">Bias Monitoring</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Real-time statistical calculations detect deviations in scoring by demographic, tracks, or affiliations.
            </p>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col gap-3">
            <span className="material-symbols-outlined text-tertiary text-[28px]">shield</span>
            <h3 className="font-headline-md text-headline-md text-on-surface">Duplicate Guard</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Linguistic profiling scans applicant pools for overlapping submissions and clusters duplicate accounts.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-white/5 mt-auto text-center text-on-surface-variant font-body-sm text-body-sm">
        <p>&copy; {new Date().getFullYear()} HackOS. All rights reserved. Powered by Vertex AI.</p>
      </footer>
    </div>
  );
};
