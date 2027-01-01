import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeSlash as EyeOff, ArrowLeft, Check } from '@phosphor-icons/react';
import AuroraBeamBackground from '../components/ui/AuroraBeamBackground';
import { useAuth } from '../hooks/useAuth.jsx';

function SignupPage() {
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'professional'
  });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState('');

  const emailInvalid = touched.email && formData.email.length > 0 && !formData.email.includes('@');
  const googleAuthUrl = `${import.meta.env.VITE_API_URL || ''}/api/auth/google?role=${formData.userType}`;

  const passwordRules = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { label: 'One number', met: /\d/.test(formData.password) }
  ];

  const allRulesMet = passwordRules.every((r) => r.met);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Enter your full name.');
      return;
    }
    if (!formData.email.includes('@')) {
      setError('Enter a valid email address (for example, you@domain.com).');
      return;
    }
    if (!allRulesMet) {
      setError('Make sure your password meets all listed requirements.');
      return;
    }
    setError('');
    const result = await signup({
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role: formData.userType,
    });
    if (!result.success) {
      setError(result.error);
      return;
    }
    navigate(result.user.role === 'founder' ? '/dashboard/founder' : '/dashboard/professional', {
      replace: true,
    });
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

        <div className="w-full max-w-md mx-auto py-3">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#131B2B]">
            Create your account
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Start posting weekend projects or applying for small equity stakes.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <div>
              <span className="block text-sm font-medium text-slate-800 mb-2">
                I am joining as a
              </span>
              <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
                <button
                  type="button"
                  role="radio"
                  aria-checked={formData.userType === 'professional'}
                  onClick={() => setFormData((prev) => ({ ...prev, userType: 'professional' }))}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                    formData.userType === 'professional'
                      ? 'border-[#2F4A63] bg-[#CFEAE0]/50 text-[#131B2B]'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Weekend pro
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={formData.userType === 'founder'}
                  onClick={() => setFormData((prev) => ({ ...prev, userType: 'founder' }))}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                    formData.userType === 'founder'
                      ? 'border-[#2F4A63] bg-[#CFEAE0]/50 text-[#131B2B]'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Founder
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Alex Rivera"
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#2F4A63]"
                required
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                Email address
              </label>
              <input
                id="signup-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={emailInvalid}
                placeholder="you@domain.com"
                className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#2F4A63] ${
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
              <label htmlFor="signup-password" className="block text-sm font-medium text-slate-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full px-3.5 pr-11 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-600 focus:border-[#2F4A63]"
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
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1" aria-live="polite">
                {passwordRules.map((rule) => (
                  <li
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-xs ${
                      rule.met ? 'text-green-700 font-medium' : 'text-slate-600'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 ${rule.met ? 'text-green-700' : 'text-slate-400'}`} />
                    <span>{rule.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className="my-3.5 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-600">or</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <a
            href={googleAuthUrl}
            className="w-full py-2 px-4 border border-slate-300 rounded-lg text-sm font-medium text-[#131B2B] bg-white hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2.5"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </a>

          <p className="text-sm text-slate-600 mt-3.5">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#2F4A63] hover:text-[#131B2B]">
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-600">
          By creating an account, you agree to the Terms of Service and Privacy Policy.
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
            {formData.userType === 'founder'
              ? 'Ship weekend milestones without cash burn.'
              : 'Build ownership stakes on your weekends.'}
          </h2>
          <p className="text-sm text-[#CFEAE0]/90 leading-relaxed">
            Every project is scoped to 6–16 hours with pre-agreed equity splits before any work starts.
          </p>
          <p className="text-xs text-[#CFEAE0]/70 pt-2">
            $0 to browse or post · $29 flat fee only on completion
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
