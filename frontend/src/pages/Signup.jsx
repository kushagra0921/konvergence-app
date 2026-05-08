import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import AuthLayout from '../layouts/AuthLayout';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useToast } from '../contexts/ToastContext';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await api.post('/auth/signup', { email, password });
      addToast('Account created securely. Please log in.', 'success');
      navigate('/login');
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Signup failed. Please try again.';
      setError(errMsg);
      addToast(errMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Create your inbox." 
      subtitle="Start receiving honest, anonymous feedback."
    >
      <form onSubmit={handleSignup} className="space-y-6">
        <InputField
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        
        <InputField
          label="Password"
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min. 6 characters"
          required
          error={error}
        />

        <div className="pt-4">
          <Button type="submit" fullWidth isLoading={isLoading}>
            Claim Link
          </Button>
        </div>
      </form>
      
      <p className="mt-8 text-center text-sm text-zinc-400">
        Already have an account?{' '}
        <Link 
          to="/login" 
          className="font-medium text-amber-500 hover:text-amber-400 transition-colors focus:outline-none focus:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
