import React from 'react';

const FeedbackCard = ({ feedback, onDelete }) => {
  const formattedDate = new Date(feedback.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });

  return (
    <div className="group bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] hover:-translate-y-1">
      <div className="flex justify-between items-start gap-4 mb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-amber-500/70 tracking-wider uppercase">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {formattedDate}
        </div>
        
        {onDelete && (
          <button
            onClick={() => onDelete(feedback._id)}
            className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-zinc-500 hover:text-red-400 focus:outline-none focus:opacity-100 p-2 hover:bg-red-500/10 rounded-full"
            aria-label="Delete feedback"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
      
      <p className="text-zinc-100 text-lg leading-relaxed whitespace-pre-wrap font-serif">
        "{feedback.message}"
      </p>
    </div>
  );
};

export default FeedbackCard;
