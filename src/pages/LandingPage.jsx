import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Handshake,
  TrendingUp,
  Users,
  Target,
  Shield,
  Star,
  Briefcase,
  Code,
  Palette,
  Clock
} from 'lucide-react';
import { AuthModal } from '../components';

function LandingPage() {
  const [authModal, setAuthModal] = useState({ isOpen: false, defaultTab: 'login' });

  const openAuthModal = (tab = 'login') => {
    setAuthModal({ isOpen: true, defaultTab: tab });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, defaultTab: 'login' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white font-bold text-sm sm:text-base">
                S
              </div>
              <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                SideStake
              </div>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-8">
              <button 
                onClick={() => openAuthModal('login')}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm sm:text-base"
              >
                Login
              </button>
              <button 
                onClick={() => openAuthModal('signup')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 sm:px-6 sm:py-2.5 rounded-xl hover:shadow-lg transition-all duration-200 font-medium text-sm sm:text-base"
              >
                Post project
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Split Layout */}
      <section className="relative pt-8 pb-16 min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
        {/* Overlay Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-4 sm:space-y-6 animate-slide-in-left text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-blue-700">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="hidden sm:inline">Now live: 47+ weekend projects available</span>
                <span className="sm:hidden">47+ live projects</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Weekend work.
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent block">
                  Tiny stake. Real upside.
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                SideStake connects founders with weekend professionals for
                scoped projects paid in small slices of equity instead of cash.
              </p>
              
              {/* Stats Bar */}
              <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-6 py-2">
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">0.1-0.5%</div>
                  <div className="text-xs text-gray-600">Typical equity</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">6-16h</div>
                  <div className="text-xs text-gray-600">Weekend hours</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">$29</div>
                  <div className="text-xs text-gray-600">Success fee</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <Link
                  to="/dashboard/founder"
                  className="flex-1 px-4 sm:px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-200 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  I&apos;m a founder
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dashboard/professional"
                  className="flex-1 px-4 sm:px-6 py-3 bg-white text-blue-600 border-2 border-blue-200 font-semibold rounded-xl hover:border-blue-300 hover:shadow-lg transition-all duration-200 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  I&apos;m a weekend pro
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Trust Bar */}
              <div className="pt-3">
                <p className="text-xs text-gray-500 mb-3">
                  Built for bootstrapped founders and ambitious builders with a day job
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-gray-500">
                  <span className="px-2 py-1 rounded-full bg-white border border-gray-100">
                    No full-time commitments
                  </span>
                  <span className="px-2 py-1 rounded-full bg-white border border-gray-100">
                    Clear equity
                  </span>
                  <span className="px-2 py-1 rounded-full bg-white border border-gray-100">
                    Milestone-driven
                  </span>
                </div>
              </div>
            </div>

            {/* Right: UI Mock */}
            <div className="relative animate-slide-in-right mt-8 lg:mt-0">
              {/* Floating Elements - Hidden on mobile */}
              <div className="hidden sm:block absolute -top-4 -right-4 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl opacity-20 animate-pulse"></div>
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
              
              <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 border border-gray-100 hover-lift hover-glow relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900">
                        Weekend gigs board
                      </h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-500">
                        47 live projects
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all duration-200 hover:border-blue-200 group">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                            <Code className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              SaaS Landing Revamp
                            </h4>
                            <p className="text-xs text-gray-500">
                              ~10–12 weekend hours
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-blue-600">
                            0.25%
                          </span>
                          <p className="text-xs text-gray-500">equity</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 ml-11">
                        Need React dev to redesign marketing site and hook basic
                        analytics.
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs ml-11">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3" />
                          <span className="hidden sm:inline">Weekend scope</span>
                          <span className="sm:hidden">Weekend</span>
                        </span>
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full whitespace-nowrap">
                          <span className="hidden sm:inline">Frontend • SaaS</span>
                          <span className="sm:hidden">Frontend</span>
                        </span>
                        <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full whitespace-nowrap">
                          <span className="hidden sm:inline">MVP stage</span>
                          <span className="sm:hidden">MVP</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all duration-200 hover:border-purple-200 group">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                            <Palette className="w-4 h-4 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              Brand kit for AI tool
                            </h4>
                            <p className="text-xs text-gray-500">
                              ~6–8 weekend hours
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-purple-600">
                            0.15%
                          </span>
                          <p className="text-xs text-gray-500">equity</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 ml-11">
                        Looking for a designer to create logo, color system,
                        and basic style guide.
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs ml-11">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3" />
                          <span className="hidden sm:inline">Weekend scope</span>
                          <span className="sm:hidden">Weekend</span>
                        </span>
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full whitespace-nowrap">
                          <span className="hidden sm:inline">Design • Brand</span>
                          <span className="sm:hidden">Design</span>
                        </span>
                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full whitespace-nowrap">
                          <span className="hidden sm:inline">Idea stage</span>
                          <span className="sm:hidden">Idea</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <Link
                      to="/projects"
                      className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium text-center block text-sm sm:text-base hover-glow"
                    >
                      <span className="hidden sm:inline">Browse all 47 weekend stakes →</span>
                      <span className="sm:hidden">Browse stakes →</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Simple 3-step process
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How SideStake works
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Scoped weekend projects. Tiny equity stakes. Clear agreements. No ongoing commitments.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 relative">
            {/* Connection Lines - Hidden on mobile */}
            <div className="hidden lg:block absolute top-20 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200"></div>
            
            <div className="text-center group relative sm:col-span-1">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:shadow-xl transition-all duration-300 hover-lift">
                  <Search className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs sm:text-sm">
                  1
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                Post or find scoped gigs
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Founders define clear weekend-sized projects (6-16 hours). Pros browse and pick what fits their skills and schedule.
              </p>
              <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-blue-600 font-medium">
                • Clear scope & deliverables
              </div>
            </div>

            <div className="text-center group relative sm:col-span-1">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:shadow-xl transition-all duration-300 hover-lift">
                  <Handshake className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xs sm:text-sm">
                  2
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                Lock in a tiny stake
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Agree on a small fixed equity slice (0.1-0.5%) tied to specific milestones and deliverables.
              </p>
              <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-purple-600 font-medium">
                • Milestone-based vesting
              </div>
            </div>

            <div className="text-center group relative sm:col-span-2 lg:col-span-1">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:shadow-xl transition-all duration-300 hover-lift">
                  <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xs sm:text-sm">
                  3
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                Ship and earn ownership
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Complete the project, get it approved, and your equity stake vests automatically. $29 success fee applies.
              </p>
              <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-green-600 font-medium">
                • Automatic equity vesting
              </div>
            </div>
          </div>
          
          {/* Bottom CTA */}
          <div className="text-center mt-12 sm:mt-16">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm sm:text-base lg:text-lg font-semibold rounded-xl hover:shadow-xl transition-all duration-200 hover-glow"
            >
              <span className="hidden sm:inline">See live weekend projects</span>
              <span className="sm:hidden">See projects</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Two Personas Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* For Founders */}
            <div className="bg-white rounded-2xl p-10 shadow-lg animate-fade-in hover-lift hover-glow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                For founders
              </h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Ship critical tasks without burning cash – pay with tiny
                    equity stakes.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Attract high-skill builders who are curious about your
                    vision.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Use simple, milestone-based agreements for each project.
                  </span>
                </li>
              </ul>
              <Link
                to="/dashboard/founder"
                className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center gap-2"
              >
                View founder workflow
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* For Professionals */}
            <div className="bg-white rounded-2xl p-10 shadow-lg animate-fade-in hover-lift hover-glow" style={{ animationDelay: '200ms' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                For weekend professionals
              </h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Turn a few focused weekends into small ownership stakes in
                    promising startups.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Filter by domain, tech stack, equity range, and time
                    commitment.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">
                    Track all your stakes and completed gigs in one simple
                    dashboard.
                  </span>
                </li>
              </ul>
              <Link
                to="/dashboard/professional"
                className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center gap-2"
              >
                View weekend stakes
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full text-sm font-medium text-green-700 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="hidden sm:inline">47 live projects • Updated 2 minutes ago</span>
              <span className="sm:hidden">47 live projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Live weekend stakes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real projects you can ship in a few weekends for small equity slices. 
              <span className="text-blue-600 font-semibold">No cash required</span> — just your skills and weekend time.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {[
              {
                name: 'Analytics dashboard MVP',
                desc: 'Set up a basic metrics dashboard with charts and auth.',
                equity: '0.2% equity',
                time: '~2–3 weekends',
                stage: 'MVP',
                category: 'SaaS • Frontend',
                icon: Code
              },
              {
                name: 'Brand + landing combo',
                desc: 'Design logo, color system, and hero section for homepage.',
                equity: '0.15% equity',
                time: '~1–2 weekends',
                stage: 'Idea',
                category: 'Design • Brand',
                icon: Palette
              },
              {
                name: 'Sales outreach engine',
                desc: 'Set up outbound email pipeline with templates and CRM.',
                equity: '0.3% equity',
                time: '~2 weekends',
                stage: 'Revenue',
                category: 'Sales • Ops',
                icon: Briefcase
              },
              {
                name: 'Auth & billing integration',
                desc: 'Implement auth and Stripe billing for early users.',
                equity: '0.25% equity',
                time: '~2–3 weekends',
                stage: 'MVP',
                category: 'Backend • Infra',
                icon: Shield
              },
              {
                name: 'Experiment tracking setup',
                desc: 'Configure product analytics and event tracking.',
                equity: '0.18% equity',
                time: '~1–2 weekends',
                stage: 'MVP',
                category: 'Product • Data',
                icon: TrendingUp
              },
              {
                name: 'Pitch deck polish',
                desc: 'Refine existing deck and narrative for seed fundraise.',
                equity: '0.12% equity',
                time: '~1 weekend',
                stage: 'Idea',
                category: 'Pitch • Story',
                icon: Briefcase
              }
            ].map((project, i) => {
              const Icon = project.icon;
              return (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200 group"
                >
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-blue-600 bg-blue-50 px-2 sm:px-3 py-1 rounded-full">
                      {project.equity}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-3 text-xs sm:text-sm leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-3 sm:mb-4 text-xs">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span className="hidden sm:inline">{project.time}</span>
                      <span className="sm:hidden">{project.time.split(' ')[0]}</span>
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full ${
                        project.stage === 'Idea'
                          ? 'bg-orange-100 text-orange-700'
                          : project.stage === 'MVP'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      <span className="hidden sm:inline">{project.stage} stage</span>
                      <span className="sm:hidden">{project.stage}</span>
                    </span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      <span className="hidden sm:inline">{project.category}</span>
                      <span className="sm:hidden">{project.category.split(' ')[0]}</span>
                    </span>
                  </div>
                  <Link
                    to="/projects"
                    className="w-full py-2 sm:py-2.5 text-blue-600 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors font-medium text-xs sm:text-sm text-center block"
                  >
                    <span className="hidden sm:inline">View project details</span>
                    <span className="sm:hidden">View details</span>
                  </Link>
                </div>
              );
            })}
          </div>
          
          {/* Bottom CTA */}
          <div className="text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-200 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-2xl"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Don't see your perfect project?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                New weekend stakes are posted daily. Set up alerts for your skills or post your own project to attract weekend professionals.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Link
                  to="/projects"
                  className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium text-sm sm:text-base hover-glow"
                >
                  <span className="hidden sm:inline">Browse all 47 projects</span>
                  <span className="sm:hidden">Browse projects</span>
                </Link>
                <Link
                  to="/post-project"
                  className="px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-blue-200 text-blue-600 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 font-medium text-sm sm:text-base"
                >
                  <span className="hidden sm:inline">Post your project</span>
                  <span className="sm:hidden">Post project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-full text-sm font-medium text-yellow-700 mb-6">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="hidden sm:inline">4.9/5 average rating from 200+ completed projects</span>
              <span className="sm:hidden">4.9/5 from 200+ projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Loved by founders and weekend pros
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from people building equity stakes on weekends
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="ml-2 text-xs sm:text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg leading-relaxed">
                &quot;Turned two weekends of work into a real stake in a SaaS company. It feels like <span className="font-semibold text-blue-600">angel investing with my skills</span> instead of cash.&quot;
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                  AD
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">
                    Ananya Desai
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    <span className="hidden sm:inline">Frontend Engineer • 0.4% total equity earned</span>
                    <span className="sm:hidden">Frontend Engineer</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-purple-50/30 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="ml-2 text-xs sm:text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg leading-relaxed">
                &quot;SideStake helped me ship my first version without hiring full-time. <span className="font-semibold text-purple-600">Small equity trades</span> for each project made it doable as a bootstrapped founder.&quot;
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                  RK
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">Rahul Khanna</div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    <span className="hidden sm:inline">Founder • Shipped MVP with 1.2% total equity</span>
                    <span className="sm:hidden">Founder</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-green-50/30 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="ml-2 text-xs sm:text-sm font-medium text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base lg:text-lg leading-relaxed">
                &quot;Instead of random side projects, my weekends now go into <span className="font-semibold text-green-600">tiny slices of startups</span> I believe in. It's like having a diversified portfolio.&quot;
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                  LM
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">Leo Martin</div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    <span className="hidden sm:inline">Product Designer • 6 projects, 0.8% total equity</span>
                    <span className="sm:hidden">Product Designer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center p-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex justify-center items-center gap-4 mb-6">
                <Shield className="w-8 h-8 text-white" />
                <div className="text-2xl font-bold text-white">200+</div>
                <span className="text-white/90">successful projects completed</span>
              </div>
              <p className="text-white/90 font-medium text-lg max-w-3xl mx-auto leading-relaxed">
                Project-scoped agreements, clear deliverables, and milestone-based equity triggers keep both sides protected. 
                <span className="text-yellow-300 font-semibold">$29 success fee</span> only applies when projects are completed.
              </p>
              <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Milestone-based vesting</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Clear project scope</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                  <span>Automatic equity vesting</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative">
          {/* Live indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white mb-6 sm:mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="hidden sm:inline">47 weekend projects live now • Join 200+ builders earning equity</span>
            <span className="sm:hidden">47 live projects • 200+ builders</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to turn your weekends into
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              tiny stakes in tomorrow's startups?
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-blue-100 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
            Post a project as a founder or claim your first weekend stake as a professional. 
            No cash required to start. No long-term commitments.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-8 sm:mb-12">
            <Link
              to="/dashboard/founder"
              className="group inline-flex items-center gap-3 px-6 sm:px-10 py-4 sm:py-5 bg-white text-blue-600 text-base sm:text-lg font-bold rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <Target className="w-5 h-5 sm:w-6 sm:h-6" />
              Start as founder
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/dashboard/professional"
              className="group inline-flex items-center gap-3 px-6 sm:px-10 py-4 sm:py-5 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white text-base sm:text-lg font-bold rounded-2xl hover:bg-white/20 hover:border-white/50 transition-all duration-300 hover:-translate-y-1"
            >
              <Users className="w-5 h-5 sm:w-6 sm:h-6" />
              Start as weekend pro
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-blue-200 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Milestone-based agreements</span>
              <span className="sm:hidden">Milestone-based</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Weekend-scoped projects</span>
              <span className="sm:hidden">Weekend-scoped</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Automatic equity vesting</span>
              <span className="sm:hidden">Auto vesting</span>
            </div>
          </div>
        </div>
      </section>

      <AuthModal 
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        defaultTab={authModal.defaultTab}
      />
    </div>
  );
}

export default LandingPage;
