import React, { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from '../../components/common/Button';
import BrandMark from '../../components/common/BrandMark';
import { useAuth } from '../../hooks/useAuth';
import { useWebsite } from '../../context/WebsiteContext';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const { siteData } = useWebsite();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login({ email, password });
      const redirectTo = location.state?.from?.pathname || '/admin';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.friendlyMessage || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-shell min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 aww-grid aww-grid-mask opacity-55 pointer-events-none" />

      <div className="aww-card rounded-3xl relative z-10 w-full max-w-md p-8 md:p-10 space-y-6 text-[#09090B]">
        <div className="space-y-3 text-center">
          <div className="inline-flex items-center justify-center">
            <BrandMark className="w-10 h-10" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#09090B]">
            {siteData?.company?.companyName || 'Admin Studio'}
          </h1>
          <p className="text-xs text-[#475569] flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#4F46E5]" />
            Sign in with your administrator account to manage content.
          </p>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 font-medium">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="admin-label">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="admin-input"
            />
          </div>
          <div>
            <label className="admin-label">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="admin-input"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
