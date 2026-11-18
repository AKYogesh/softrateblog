import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@techpulse.io');
    setPassword('AdminPassword123!');
  };

  return (
    <div className="min-h-screen bg-surface-container-low flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl border border-crisp p-8 sm:p-10 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-fixed mb-2 shadow-sm">
            <span className="material-symbols-outlined text-3xl text-primary">security</span>
          </div>
          <h1 className="font-headline-md text-headline-md text-editorial-navy font-semibold">
            TechPulse Editorial CMS
          </h1>
          <p className="font-body-ui text-body-ui text-on-surface-variant text-sm">
            Sign in with administrative credentials to access the publication studio.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-lg bg-status-danger/10 border border-status-danger/30 text-status-danger font-label-md text-label-md flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block font-label-md text-label-md text-editorial-navy font-semibold uppercase tracking-wider">
              Work Email
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
                mail
              </span>
              <input
                type="email"
                required
                className="w-full bg-surface-container-low pl-10 pr-4 py-2.5 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline border border-crisp focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all"
                placeholder="editor@techpulse.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block font-label-md text-label-md text-editorial-navy font-semibold uppercase tracking-wider">
                Security Password
              </label>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
                lock
              </span>
              <input
                type="password"
                required
                className="w-full bg-surface-container-low pl-10 pr-4 py-2.5 rounded-lg text-body-ui font-body-ui text-on-surface placeholder:text-outline border border-crisp focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg bg-primary hover:bg-editorial-navy text-on-primary font-body-ui-medium text-body-ui font-medium transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Authenticate Session</span>
                <span className="material-symbols-outlined text-base">login</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials Quick-Fill Helper */}
        <div className="p-4 rounded-xl bg-surface-container-low border border-crisp/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase font-semibold text-primary">Initial Administrator</span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-xs text-primary hover:underline font-medium cursor-pointer"
            >
              Autofill Demo Credentials
            </button>
          </div>
          <p className="font-code-inline text-code-inline text-xs text-on-surface-variant">
            admin@techpulse.io / AdminPassword123!
          </p>
        </div>

        <div className="text-center">
          <Link to="/" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">
            ← Return to Public Website
          </Link>
        </div>

      </div>
    </div>
  );
}
