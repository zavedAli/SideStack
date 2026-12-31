import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeSlash as EyeOff, ArrowLeft } from '@phosphor-icons/react';
import AuroraBeamBackground from '../components/ui/AuroraBeamBackground';

function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [error, setError] = useState('');

  const emailInvalid = touched.email && email.length > 0 && !email.includes('@');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address (for example, you@domain.com).');
      return;
    }
    if (!password) {
      setError('Enter your password to sign in.');
      return;
    }
    setError('');
    navigate('/dashboard/professional');
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-white text-slate-900 grid lg:grid-cols-12">
      {/* Left: Compact Form */}
      <div className="lg:col-span-6 lg:h-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#131B2B] flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              SideStake
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </Link>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto py-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#131B2B]">
            Sign in to SideStake
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Access your weekend projects, applications, and equity ledger.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={emailInvalid}
                placeholder="you@domain.com"
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#2F4A63] ${
                  emailInvalid ? 'border-red-600' : 'border-slate-300'
                }`}
                required
              />
              {emailInvalid && (
                <p className="text-xs text-red-700 mt-1">
                  Enter a valid email address (for example, you@domain.com).
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-sm font-medium text-slate-800">
                  Password
                </label>
                <span className="text-xs text-slate-600">Minimum 8 characters</span>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your password"
                  className="w-full px-3.5 pr-11 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#2F4A63]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-600 hover:text-slate-900 rounded"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] transition-colors text-sm"
              >
                Sign in to SideStake
              </button>
          </form>

          <p className="text-sm text-slate-600 mt-4">
            New to SideStake?{' '}
            <Link to="/signup" className="font-semibold text-[#2F4A63] hover:text-[#131B2B]">
              Create an account
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} SideStake · Clear weekend equity agreements
        </p>
      </div>

      {/* Right: Fixed Aurora Beam Panel */}
      <div className="hidden lg:flex lg:col-span-6 lg:h-full relative overflow-hidden bg-[#03070b] border-l border-slate-200 p-12 flex-col justify-between">
        <AuroraBeamBackground className="absolute inset-0" />

        <dl className="relative z-10 grid grid-cols-3 gap-6 pb-5 border-b border-[#CFEAE0]/20">
          <div>
            <dt className="text-xs text-[#CFEAE0]/75">Equity range</dt>
            <dd className="font-display text-lg font-bold text-white tabular-nums mt-0.5">0.1–0.5%</dd>
          </div>
          <div>
            <dt className="text-xs text-[#CFEAE0]/75">Time scope</dt>
            <dd className="font-display text-lg font-bold text-white tabular-nums mt-0.5">6–16 hrs</dd>
          </div>
          <div>
            <dt className="text-xs text-[#CFEAE0]/75">Completion fee</dt>
            <dd className="font-display text-lg font-bold text-white tabular-nums mt-0.5">$29 flat</dd>
          </div>
        </dl>

        <div className="relative z-10 max-w-md space-y-3">
          <h2 className="font-display text-3xl font-bold text-white tracking-tight leading-tight">
            Pick up right where you left off.
          </h2>
          <p className="text-sm text-[#CFEAE0]/90 leading-relaxed">
            Review milestone approvals, check pending applications, and track your vested equity without leaving your day job.
          </p>
          <p className="text-xs text-[#CFEAE0]/70 pt-2">
            $0 listing fee · $29 flat fee only on completion
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
