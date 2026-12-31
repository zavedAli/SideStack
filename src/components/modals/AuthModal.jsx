import { useState } from 'react';
import { X, Eye, EyeSlash as EyeOff, Check } from '@phosphor-icons/react';

function AuthModal({ isOpen, onClose, defaultTab = 'login' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    userType: 'professional'
  });

  if (!isOpen) return null;

  const passwordRules = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { label: 'One number', met: /\d/.test(formData.password) }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Auth submission:', { ...formData, type: activeTab });
    onClose();
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div
      className="fixed inset-0 bg-gray-900/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={activeTab === 'login' ? 'Sign in' : 'Create account'}
    >
      <div
        className="bg-white rounded-xl border border-gray-200 shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-4 right-4 p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 pb-0">
          <div className="mb-6 pr-8">
            <h2 className="text-xl font-semibold text-gray-900">
              {activeTab === 'login' ? 'Sign in to SideStake' : 'Create your SideStake account'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {activeTab === 'login'
                ? 'Access your weekend projects and equity agreements.'
                : 'Post scoped projects or apply for small equity stakes.'}
            </p>
          </div>

          <div className="flex border-b border-gray-200 mb-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'login'}
              onClick={() => setActiveTab('login')}
              className={`flex-1 pb-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'login'
                  ? 'border-[#2F4A63] text-[#2F4A63]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'signup'}
              onClick={() => setActiveTab('signup')}
              className={`flex-1 pb-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'signup'
                  ? 'border-[#2F4A63] text-[#2F4A63]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Create account
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6">
          <div className="space-y-4">
            {activeTab === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-sm font-medium text-gray-800 mb-1.5">
                  Full name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#2F4A63] focus-visible:outline-2 focus-visible:outline-blue-700"
                  placeholder="Alex Rivera"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-sm font-medium text-gray-800 mb-1.5">
                Email address
              </label>
              <input
                id="auth-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#2F4A63] focus-visible:outline-2 focus-visible:outline-blue-700"
                placeholder="you@domain.com"
                required
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-sm font-medium text-gray-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete={activeTab === 'login' ? 'current-password' : 'new-password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-3.5 pr-11 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#2F4A63] focus-visible:outline-2 focus-visible:outline-blue-700"
                  placeholder={activeTab === 'login' ? 'Enter your password' : 'Create a password'}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-600 hover:text-gray-900 rounded"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {activeTab === 'signup' && (
                <ul className="mt-2 space-y-1" aria-live="polite">
                  {passwordRules.map((rule) => (
                    <li
                      key={rule.label}
                      className={`flex items-center gap-1.5 text-xs ${
                        rule.met ? 'text-green-700' : 'text-gray-600'
                      }`}
                    >
                      <Check className={`w-3.5 h-3.5 ${rule.met ? 'text-green-700' : 'text-gray-400'}`} />
                      <span>{rule.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {activeTab === 'signup' && (
              <div>
                <span className="block text-sm font-medium text-gray-800 mb-1.5">
                  Account type
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, userType: 'founder' }))}
                    className={`py-2.5 px-3 border rounded-lg text-sm font-medium transition-colors ${
                      formData.userType === 'founder'
                        ? 'border-[#2F4A63] bg-[#CFEAE0]/50 text-[#131B2B]'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Founder
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, userType: 'professional' }))}
                    className={`py-2.5 px-3 border rounded-lg text-sm font-medium transition-colors ${
                      formData.userType === 'professional'
                        ? 'border-[#2F4A63] bg-[#CFEAE0]/50 text-[#131B2B]'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Professional
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-2.5 bg-[#2F4A63] text-white font-medium rounded-lg hover:bg-[#131B2B] transition-colors text-sm"
          >
            {activeTab === 'login' ? 'Sign in' : 'Create account'}
          </button>

          {activeTab === 'login' && (
            <div className="text-center mt-4">
              <button
                type="button"
                className="text-sm text-[#2F4A63] hover:text-[#131B2B] font-medium"
              >
                Forgot password?
              </button>
            </div>
          )}

          {activeTab === 'signup' && (
            <p className="text-xs text-gray-600 text-center mt-4 leading-relaxed">
              By creating an account, you agree to the{' '}
              <a href="#" className="text-[#2F4A63] hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-[#2F4A63] hover:underline">Privacy Policy</a>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default AuthModal;
