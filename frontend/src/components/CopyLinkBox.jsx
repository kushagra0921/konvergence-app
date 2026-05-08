import React from 'react';
import { useToast } from '../contexts/ToastContext';
import Button from './Button';

const CopyLinkBox = ({ linkId }) => {
  const { addToast } = useToast();
  const feedbackLink = `${window.location.origin}/feedback/${linkId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(feedbackLink);
      addToast('Link copied to clipboard!', 'success');
    } catch (err) {
      addToast('Failed to copy link', 'error');
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-8 relative overflow-hidden group">
      {/* Subtle background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/20 rounded-full blur-[60px] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      
      <div className="relative z-10">
        <h2 className="font-serif text-2xl font-semibold text-white mb-2">Your Public Link</h2>
        <p className="text-sm text-zinc-400 mb-6">Share this unique link on your socials to start receiving anonymous thoughts.</p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-zinc-300 font-mono truncate flex items-center shadow-inner">
            {feedbackLink}
          </div>
          <Button onClick={handleCopy} className="whitespace-nowrap shrink-0 px-6 py-3">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Link
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CopyLinkBox;
