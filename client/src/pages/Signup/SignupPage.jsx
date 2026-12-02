import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      await signup({ fullName, email, password });
      navigate('/login', { state: { message: 'Account created. Please sign in.' } });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        'Unable to create account. Please try again.';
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
            <h1 className="text-2xl font-semibold text-on-surface mb-1.5">Create your account</h1>
            <p className="text-sm text-on-surface-variant">
              Join STREET to report road problems and track their resolution.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded border border-error/30 bg-red-50 px-4 py-3 text-sm text-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-on-surface">Full name</span>
              <input
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-field"
              />
            </label>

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

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-on-surface">Password</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-outline absolute left-3 pointer-events-none text-xl" aria-hidden="true">
                  lock
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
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
              <span className="text-xs text-on-surface-variant">Must contain letters and numbers</span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-on-surface">Confirm password</span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input-field"
              />
            </label>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-secondary hover:underline">
              Sign in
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
