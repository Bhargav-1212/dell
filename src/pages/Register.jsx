import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export const Register = () => {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'participant',
    institution: '',
    skills: ''
  });

  const [extractedSkills, setExtractedSkills] = useState(['Python', 'Machine Learning', 'React']);

  // Dynamic skill extraction effect
  useEffect(() => {
    if (!formData.skills.trim()) {
      setExtractedSkills(['Python', 'Machine Learning', 'React']);
      return;
    }
    const parsed = formData.skills
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
    setExtractedSkills(parsed);
  }, [formData.skills]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData.email, formData.role);
    
    // Redirect to correct dashboard
    if (formData.role === 'organizer') navigate('/organizer');
    else if (formData.role === 'reviewer') navigate('/reviewer');
    else if (formData.role === 'participant') navigate('/participant');
  };

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen flex flex-col items-center justify-center relative overflow-x-hidden selection:bg-primary/30 selection:text-primary-fixed font-body-lg py-12">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="w-full max-w-2xl px-margin-mobile md:px-0 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-white/5 mx-auto mb-4 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-2xl">terminal</span>
          </div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-2">Initialize Account</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Join the hyper-functional AI management ecosystem.</p>
        </div>

        {/* Glassmorphic Card Level 2 Elevation */}
        <div className="bg-[#121212]/80 backdrop-blur-[12px] border border-white/10 rounded-xl p-6 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] bg-gradient-to-b from-white/[0.02] to-transparent">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Row 1: Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="input-dark rounded-lg px-4 py-3 font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="input-dark rounded-lg px-4 py-3 font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
              </div>
            </div>

            {/* Row 2: Email */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="email">Work Email</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">mail</span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@institution.edu"
                  className="input-dark rounded-lg pl-12 pr-4 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
              </div>
            </div>

            {/* Row 3: Password */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="password">Security Key</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">key</span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="input-dark rounded-lg pl-12 pr-4 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                  required
                />
              </div>
            </div>

            {/* Row 4: Role Selector */}
            <div className="flex flex-col gap-3">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">System Role</label>
              <div className="grid grid-cols-3 gap-3">
                <label className="cursor-pointer relative">
                  <input
                    type="radio"
                    name="role"
                    value="participant"
                    checked={formData.role === 'participant'}
                    onChange={handleChange}
                    className="peer sr-only"
                  />
                  <div className="rounded-lg border border-outline-variant bg-surface-container-lowest px-2 py-3 text-center peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary text-on-surface-variant font-body-sm text-body-sm transition-all flex flex-col items-center gap-1 hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[20px]">terminal</span>
                    <span>Participant</span>
                  </div>
                </label>
                <label className="cursor-pointer relative">
                  <input
                    type="radio"
                    name="role"
                    value="reviewer"
                    checked={formData.role === 'reviewer'}
                    onChange={handleChange}
                    className="peer sr-only"
                  />
                  <div className="rounded-lg border border-outline-variant bg-surface-container-lowest px-2 py-3 text-center peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary text-on-surface-variant font-body-sm text-body-sm transition-all flex flex-col items-center gap-1 hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[20px]">grading</span>
                    <span>Reviewer</span>
                  </div>
                </label>
                <label className="cursor-pointer relative">
                  <input
                    type="radio"
                    name="role"
                    value="organizer"
                    checked={formData.role === 'organizer'}
                    onChange={handleChange}
                    className="peer sr-only"
                  />
                  <div className="rounded-lg border border-outline-variant bg-surface-container-lowest px-2 py-3 text-center peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary text-on-surface-variant font-body-sm text-body-sm transition-all flex flex-col items-center gap-1 hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
                    <span>Organizer</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Row 5: Institution */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="institution">Institution / Organization</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">domain</span>
                <input
                  id="institution"
                  name="institution"
                  type="text"
                  value={formData.institution}
                  onChange={handleChange}
                  placeholder="e.g. Stanford University"
                  className="input-dark rounded-lg pl-12 pr-4 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface"
                />
              </div>
            </div>

            {/* Row 6: Skills Textarea */}
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="skills">Describe your skills</label>
              <textarea
                id="skills"
                name="skills"
                rows="3"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Python, ML, React, PyTorch (separate with commas)..."
                className="input-dark rounded-lg px-4 py-3 w-full font-body-lg text-body-lg placeholder:text-outline-variant/50 text-on-surface resize-none"
              />
            </div>

            {/* Dynamic AI Panel */}
            <div className="bg-[#0A0A0A] border border-secondary/20 rounded-lg p-5 flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute inset-0 bg-secondary/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">AI Extraction Engine</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container rounded-full px-2 py-1 border border-white/5">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span className="font-code text-[10px] text-on-surface-variant uppercase">Live Parsing</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 relative z-10">
                {/* Extracted Tags */}
                <div className="flex flex-wrap gap-2">
                  {extractedSkills.map((skill, index) => (
                    <div className="relative p-[1px] rounded-full bg-gradient-to-r from-secondary/10 via-secondary/30 to-secondary/10" key={index}>
                      <div className="bg-[#131313] rounded-full px-3 py-1 flex items-center gap-1.5 text-secondary font-code text-code">
                        <span>{skill}</span>
                      </div>
                    </div>
                  ))}
                  {extractedSkills.length === 0 && (
                    <div className="text-on-surface-variant/50 font-code text-code italic">Awaiting skill input...</div>
                  )}
                </div>
                {/* Computed Trajectory */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Computed Trajectory:</span>
                  <span className="font-label-caps text-label-caps text-primary bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {formData.role === 'participant' ? 'Full-Stack AI Engineer' : formData.role === 'reviewer' ? 'Technical Evaluator' : 'Console Administrator'}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button className="mt-4 w-full bg-[#0055d5] hover:bg-[#003fa4] text-white font-headline-md text-headline-md py-4 rounded-lg transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),_0_8px_32px_rgba(46,114,255,0.15)] flex items-center justify-center gap-2 group" type="submit">
              <span>Deploy Profile</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>
        </div>

        {/* Footer Meta */}
        <div className="mt-8 text-center flex items-center justify-center gap-4 text-on-surface-variant font-body-sm text-body-sm">
          <button onClick={() => navigate('/login')} className="hover:text-primary transition-colors">Existing operator?</button>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <a className="hover:text-primary transition-colors" href="#">Terms of Protocol</a>
        </div>
      </main>
    </div>
  );
};
