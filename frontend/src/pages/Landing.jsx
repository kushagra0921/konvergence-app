import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="flex-1 flex flex-col items-center">
        
        {/* HERO SECTION */}
        <section className="w-full min-h-[90vh] flex flex-col justify-center items-center px-4 relative">
          {/* Cinematic lighting */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-amber-500/15 rounded-full blur-[150px] pointer-events-none"></div>
          
          <div className="max-w-4xl w-full text-center z-10 space-y-10 mt-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-amber-500/30 text-xs font-semibold text-amber-500 uppercase tracking-widest shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Secure & Private
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-white leading-tight">
              Receive honest thoughts.
            </h1>
            <h2 className="text-2xl md:text-4xl font-serif italic text-zinc-400 tracking-wide">
              No names. No pressure. Just truth.
            </h2>
            
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
              Create your private inbox in seconds. Share your unique link and empower your audience to speak their minds freely and anonymously.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <Button onClick={() => navigate('/signup')} size="lg" className="px-10 py-4 text-lg w-full sm:w-auto">
                Claim Your Link
              </Button>
              <Button variant="glass" onClick={() => navigate('/login')} size="lg" className="px-10 py-4 text-lg w-full sm:w-auto border border-white/20">
                Sign In
              </Button>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="w-full py-32 px-4 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-serif font-bold text-white mb-4">Elegant Simplicity</h2>
              <p className="text-zinc-400">Everything you need. Nothing you don't.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'No sender account required', desc: 'Anyone with your unique link can send a message without creating an account or attaching a public profile.', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
                { title: 'Calm inbox', desc: 'A distraction-free dashboard designed to let you focus on what people are actually saying.', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
                { title: 'One shareable link', desc: 'Post it on Twitter, Instagram, or Slack. One tap and they can send you a message.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' }
              ].map((feature, i) => (
                <div key={i} className="glass-panel p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-500 group">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="w-full py-32 px-4 relative bg-black/20 border-y border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-white mb-20">How it works</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
              
              {[
                { step: '01', title: 'Claim your link', desc: 'Sign up securely and get your unique Konvergence URL.' },
                { step: '02', title: 'Share it anywhere', desc: 'Paste the link in your bio, stories, or group chats.' },
                { step: '03', title: 'Read the truth', desc: 'Open your private inbox and read the unfiltered thoughts.' }
              ].map((item, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-navy-900 border border-amber-500/30 flex items-center justify-center text-amber-500 font-serif font-bold text-xl mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-medium text-white mb-3">{item.title}</h3>
                  <p className="text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* FOOTER CTA */}
        <section className="w-full py-40 px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Ready to hear the truth?</h2>
          <Button onClick={() => navigate('/signup')} size="lg" className="px-12 py-5 text-lg">
            Create Your Private Inbox
          </Button>
        </section>

      </div>
    </MainLayout>
  );
};

export default Landing;
