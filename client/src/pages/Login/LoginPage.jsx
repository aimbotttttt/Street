import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Unable to sign in. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between gap-8 px-4 py-8 sm:px-6 lg:px-8 bg-surface">
      <header className="max-w-md w-full mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded">
          <span className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">edit_road</span>
          </span>
          <span className="font-semibold text-lg text-on-surface">STREET</span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-on-surface">
          <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
          Back
        </Link>
      </header>

      <main className="max-w-md w-full mx-auto flex-1 flex items-center">
        <div className="w-full card p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-on-surface mb-1.5">Sign in to STREET</h1>
            <p className="text-sm text-on-surface-variant">
              Enter your credentials to access your account.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded border border-error/30 bg-red-50 px-4 py-3 text-sm text-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-on-surface">Email address</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-outline absolute left-3 pointer-events-none text-xl" aria-hidden="true">
                  mail
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="citizen@citymail.gov"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </label>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-on-surface">
                  Password
                </label>
                <Link to="/forgot-password" className="text-sm text-secondary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-outline absolute left-3 pointer-events-none text-xl" aria-hidden="true">
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-outline hover:text-on-surface"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-outline-variant text-secondary focus:ring-secondary" />
              <span className="text-sm text-on-surface-variant">Keep me signed in on this device</span>
            </label>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-on-surface-variant">
            Don’t have an account?{' '}
            <Link to="/signup" className="font-medium text-secondary hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </main>

      <footer className="max-w-md w-full mx-auto text-center text-xs text-on-surface-variant">
        © {new Date().getFullYear()} STREET · Civic Infrastructure Platform
      </footer>
    </div>
  );
}
