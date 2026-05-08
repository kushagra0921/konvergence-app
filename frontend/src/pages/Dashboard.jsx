import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import CopyLinkBox from '../components/CopyLinkBox';
import FeedbackCard from '../components/FeedbackCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../contexts/ToastContext';

const Dashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userStr = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        
        if (!userStr || !token) {
          navigate('/login');
          return;
        }
        setUser(JSON.parse(userStr));

        const response = await api.get('/feedback');
        setFeedbacks(response.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          addToast('Failed to load feedback. Please refresh.', 'error');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate, addToast]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/feedback/${id}`);
      setFeedbacks(prev => prev.filter(f => f._id !== id));
      addToast('Feedback deleted', 'success');
    } catch (err) {
      addToast('Failed to delete feedback', 'error');
    }
  };

  if (isLoading || !user) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-[50vh] gap-6">
          <LoadingSpinner size="lg" color="text-amber-500" />
          <p className="text-zinc-400 font-medium tracking-wide">Decrypting your inbox...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-16 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">Inbox.</h1>
        <p className="text-lg text-zinc-400">Your private collection of honest thoughts.</p>
      </div>

      <div className="mb-20">
        <CopyLinkBox linkId={user.linkId} />
      </div>

      <div>
        <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
          <h2 className="text-2xl font-serif font-medium text-white flex items-center gap-3">
            Messages
            <span className="bg-amber-500/10 text-amber-500 text-sm py-1 px-3 rounded-full font-sans font-bold">
              {feedbacks.length}
            </span>
          </h2>
        </div>
        
        {feedbacks.length === 0 ? (
          <div className="glass-panel rounded-3xl p-16 text-center border-dashed border-white/20">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-serif font-medium text-white mb-3">It's quiet here</h3>
            <p className="text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Copy your unique link above and share it on Instagram, X, or anywhere else to start receiving anonymous messages.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {feedbacks.map((item) => (
              <FeedbackCard 
                key={item._id} 
                feedback={item} 
                onDelete={handleDelete} 
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
