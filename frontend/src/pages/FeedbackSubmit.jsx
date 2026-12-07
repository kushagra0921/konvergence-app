import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';

const FeedbackSubmit = () => {
  const { linkId } = useParams();
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await api.post(`/feedback/${linkId}`, { message });
      setStatus({ type: 'success', text: 'Sent successfully! Your message has been submitted.' });
      setMessage('');
    } catch (err) {
      setStatus({ 
        type: 'error', 
        text: err.response?.data?.message || 'Error submitting feedback. This link might be invalid.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status.type === 'success') {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-grid-pattern relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-md w-full text-center space-y-6 z-10 glass-panel p-12 rounded-3xl border-dashed border-white/20">
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-serif font-bold text-white tracking-tight">Message Delivered</h1>
          <p className="text-zinc-400">
            Your message has been submitted without creating a sender account.
          </p>
          <div className="pt-8">
            <Link to="/" className="text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors">
              Get your own private inbox &rarr;
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 relative overflow-hidden bg-grid-pattern">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-xl w-full z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-amber-500/20 text-xs font-semibold text-amber-500 uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Anonymous feedback
          </div>
          <h1 className="text-4xl font-serif font-bold text-white tracking-tight mb-4">Share your thoughts</h1>
          <p className="text-zinc-400 text-base leading-relaxed">
            Be honest, be respectful. You can send a message without creating an account or sharing a public profile.
          </p>
        </div>

        {status.type === 'error' && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/50 border border-red-900/50 text-sm text-red-400 text-center">
            {status.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-10 rounded-3xl shadow-2xl">
          <div className="mb-8 relative">
            <textarea
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none shadow-inner font-serif text-lg leading-relaxed"
              rows="6"
              placeholder="Type your honest message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={300}
              required
            ></textarea>
            <div className={`absolute bottom-5 right-5 text-xs font-medium ${message.length >= 290 ? 'text-red-400' : 'text-zinc-500'}`}>
              {message.length}/300
            </div>
          </div>

          <Button
            type="submit"
            fullWidth
            isLoading={isSubmitting}
            disabled={!message.trim()}
          >
            Send Securely
          </Button>
        </form>
        
        <div className="mt-10 text-center">
          <Link to="/" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors font-medium tracking-wide">
            POWERED BY KONVERGENCE
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSubmit;
