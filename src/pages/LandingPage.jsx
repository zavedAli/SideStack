import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MagnifyingGlass as Search, SignOut, X } from '@phosphor-icons/react';
import Parallax from '../components/ui/Parallax';
import Reveal from '../components/ui/Reveal';
import HeroIllustration from '../components/ui/HeroIllustration';
import DottedWavesBackground from '../components/ui/DottedWavesBackground';
import UserAvatar from '../components/ui/UserAvatar';
import { useAuth } from '../hooks/useAuth.jsx';;

const allProjects = [
  {
    id: 1,
    name: 'Analytics dashboard MVP',
    company: 'DataFlow',
    category: 'Frontend',
    stage: 'MVP',
    hours: '12–16 hrs',
    time: '2–3 weekends',
    equity: '0.20%',
    skills: ['React', 'Charts', 'Auth']
  },
  {
    id: 2,
    name: 'Brand & landing page kit',
    company: 'GreenTech Solutions',
    category: 'Design',
    stage: 'Idea',
    hours: '8–10 hrs',
    time: '1–2 weekends',
    equity: '0.15%',
    skills: ['Figma', 'Logo', 'Landing Page']
  },
  {
    id: 3,
    name: 'Outbound email pipeline',
    company: 'B2B Connect',
    category: 'Operations',
    stage: 'Revenue',
    hours: '6–8 hrs',
    time: '1 weekend',
    equity: '0.25%',
    skills: ['ConvertKit', 'Automation', 'Email']
  },
  {
    id: 4,
    name: 'JWT auth implementation',
    company: 'FinanceAI',
    category: 'Backend',
    stage: 'MVP',
    hours: '10–14 hrs',
    time: '2 weekends',
    equity: '0.18%',
    skills: ['Node.js', 'JWT', 'Security']
  },
  {
    id: 5,
    name: 'Product event tracking',
    company: 'SaaS Starter',
    category: 'Analytics',
    stage: 'MVP',
    hours: '6–8 hrs',
    time: '1 weekend',
    equity: '0.12%',
    skills: ['Mixpanel', 'Events', 'Funnels']
  },
  {
    id: 6,
    name: 'React Native wireframe',
    company: 'HealthTracker',
    category: 'Mobile',
    stage: 'Idea',
    hours: '12–15 hrs',
    time: '2 weekends',
    equity: '0.16%',
    skills: ['React Native', 'Prototype']
  }
];

const categories = ['All', 'Frontend', 'Design', 'Backend', 'Operations', 'Analytics', 'Mobile'];

const scopeOptions = [
  {
    id: 'weekend',
    title: '1 weekend',
    hours: '6–8 hours',
    equity: '0.15%',
    splits: [
      { step: 'Initial draft & review', share: '50%', pct: '0.075%' },
      { step: 'Final delivery & handoff', share: '50%', pct: '0.075%' }
    ]
  },
  {
    id: 'two-weekends',
    title: '2 weekends',
    hours: '10–14 hours',
    equity: '0.25%',
    splits: [
      { step: 'Core structure & setup', share: '40%', pct: '0.100%' },
      { step: 'Primary feature build', share: '40%', pct: '0.100%' },
      { step: 'QA polish & sign-off', share: '20%', pct: '0.050%' }
    ]
  },
  {
    id: 'three-weekends',
    title: '3 weekends',
    hours: '14–16 hours',
    equity: '0.40%',
    splits: [
      { step: 'Architecture & scope lock', share: '30%', pct: '0.120%' },
      { step: 'Core implementation', share: '40%', pct: '0.160%' },
      { step: 'Testing & documentation', share: '30%', pct: '0.120%' }
    ]
  }
];

function LandingPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isInitializing, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedScope, setSelectedScope] = useState('two-weekends');
  const [isScrolled, setIsScrolled] = useState(false);

  const dashboardPath =
    user?.role === 'founder' ? '/dashboard/founder' : '/dashboard/professional';

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      if (!q) return matchesCat;
      const haystack = `${p.name} ${p.company} ${p.category} ${p.stage} ${p.skills.join(' ')}`.toLowerCase();
      return matchesCat && q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, selectedCategory]);

  const activeScope = scopeOptions.find((o) => o.id === selectedScope) || scopeOptions[1];

  const categoryCounts = useMemo(() => {
    const counts = { All: allProjects.length };
    for (const p of allProjects) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#131B2B] overflow-x-clip">
      {/* Header: transparent over hero dots at top, crisp white once scrolled */}
      <header
        className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-200 ${
          isScrolled
            ? 'bg-white/95 border-slate-200'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#131B2B] text-[#CFEAE0] flex items-center justify-center font-display font-bold text-xs">
                S
              </div>
              <span className="font-display text-[17px] font-bold tracking-tight text-[#131B2B]">
                SideStake
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
              <Link to="/projects" className="hover:text-[#131B2B] transition-colors">
                Find projects
              </Link>
              <Link to="/professionals" className="hover:text-[#131B2B] transition-colors">
                Find talent
              </Link>
              <Link to="/dashboard/founder" className="hover:text-[#131B2B] transition-colors">
                Founder dashboard
              </Link>
              <Link to="/dashboard/professional" className="hover:text-[#131B2B] transition-colors">
                Pro dashboard
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {isInitializing ? null : isAuthenticated ? (
              <>
                <Link
                  to={dashboardPath}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#131B2B] hover:text-[#2F4A63] transition-colors"
                >
                  <UserAvatar user={user} size="sm" />
                  <span className="hidden sm:inline max-w-[140px] truncate">
                    {user.name}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-[#131B2B] border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <SignOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Log out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 hover:text-[#131B2B] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-[#2F4A63] text-white text-sm font-medium rounded-lg hover:bg-[#131B2B] transition-colors"
                >
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero: Wellfound-inspired balanced 12-column search + light Dotted Waves */}
      <section className="relative overflow-hidden bg-white">
        <DottedWavesBackground className="absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/75 to-transparent"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline, Search & Category Filters */}
            <Parallax speed={-14} className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-[#131B2B] tracking-[-0.04em] leading-[1.06]">
                Find weekend startup projects. See equity and scope upfront.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                SideStake connects bootstrapped founders with working professionals for
                6–16 hour deliverables paid in fixed 0.1–0.5% equity stakes.
              </p>

              {/* Forgiving Search Bar inside Hero */}
              <div className="mt-8 bg-white border border-slate-300 rounded-xl p-2 shadow-[0_12px_32px_-16px_rgba(19,27,43,0.18)] flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <label htmlFor="hero-search" className="sr-only">
                    Search projects by skill, title, or company
                  </label>
                  <input
                    id="hero-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by skill, role, or startup (e.g., React, Figma, JWT)"
                    className="w-full pl-10 pr-9 py-3 text-sm text-[#131B2B] placeholder:text-slate-600 rounded-lg focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-600 hover:text-[#131B2B] rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <Link
                  to="/projects"
                  className="px-5 py-3 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] transition-colors text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Explore marketplace
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Category filter strip */}
              <div className="mt-4 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      selectedCategory === cat
                        ? 'bg-[#131B2B] text-white border-[#131B2B]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-[#2F4A63]'
                    }`}
                  >
                    {cat}{' '}
                    <span className={selectedCategory === cat ? 'text-[#CFEAE0]' : 'text-slate-600'}>
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </Parallax>

            {/* Right: Vector Illustration */}
            <Parallax speed={18} speedX={12} className="lg:col-span-5">
              <HeroIllustration />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Live Filtered Project Feed (Wellfound-style density & clarity) */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#131B2B] tracking-tight">
                Open weekend scopes
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Showing {filteredProjects.length} of {allProjects.length} listings · $0 to apply
              </p>
            </div>
            {(query || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="text-sm font-semibold text-[#2F4A63] hover:text-[#131B2B]"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {filteredProjects.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7FAFB] px-3 -mx-3 rounded-lg transition-colors"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#131B2B] group-hover:text-[#2F4A63] transition-colors">
                        {p.name}
                      </h3>
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#CFEAE0]/70 text-[#131B2B]">
                        {p.stage}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600">
                      <span className="font-medium text-slate-800">{p.company}</span>
                      <span>·</span>
                      <span>{p.category}</span>
                      <span>·</span>
                      <span>{p.time} ({p.hours})</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 flex-shrink-0">
                    <div className="sm:text-right">
                      <div className="font-display text-lg font-extrabold text-[#2F4A63] tabular-nums">
                        {p.equity}
                      </div>
                      <div className="text-xs text-slate-600">fixed equity</div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#131B2B] group-hover:text-[#2F4A63]">
                      View
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="border border-slate-200 rounded-xl p-10 text-center bg-slate-50">
              <p className="text-sm font-semibold text-[#131B2B]">No matching projects</p>
              <p className="text-xs text-slate-600 mt-1">
                Try a different keyword (like React, Figma, or Email) or clear your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B]"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bifurcated Two-Sided Split (Wellfound's signature Founders vs Talent band) */}
      <section className="grid lg:grid-cols-2 border-b border-slate-200">
        {/* Founders */}
        <div className="bg-white px-6 sm:px-12 lg:px-16 py-16 lg:py-24 border-b lg:border-b-0 lg:border-r border-slate-200 flex justify-end">
          <Parallax speed={-10} speedX={-10} className="w-full max-w-lg">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2F4A63] mb-3">
                For founders
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#131B2B] tracking-[-0.03em] leading-tight">
                Ship a milestone without spending runway.
              </h2>
              <p className="text-sm sm:text-base text-slate-700 mt-4 leading-relaxed">
                Define a 6–16 hour deliverable, set a fixed equity slice upfront, and
                work directly with engineers, designers, and operators who want product upside.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/post-project"
                  className="px-5 py-3 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] transition-colors text-sm"
                >
                  Post a project
                </Link>
                <Link
                  to="/professionals"
                  className="text-sm font-semibold text-[#131B2B] hover:text-[#2F4A63] inline-flex items-center gap-1"
                >
                  Browse talent
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs text-slate-600 mt-4">
                $0 to list · $29 flat fee only after milestone sign-off
              </p>
            </Reveal>
          </Parallax>
        </div>

        {/* Weekend Professionals */}
        <div className="bg-[#131B2B] text-white px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex justify-start">
          <Parallax speed={12} speedX={10} className="w-full max-w-lg">
            <Reveal delay={60}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#CFEAE0] mb-3">
                For weekend pros
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.03em] leading-tight">
                Turn focused weekends into startup equity.
              </h2>
              <p className="text-sm sm:text-base text-[#CFEAE0]/85 mt-4 leading-relaxed">
                Keep your day job. Pick scopes that fit your stack and schedule,
                confirm milestone splits before writing code, and track every stake in one ledger.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/signup"
                  className="px-5 py-3 bg-[#CFEAE0] text-[#131B2B] font-semibold rounded-lg hover:bg-white transition-colors text-sm"
                >
                  Create pro profile
                </Link>
                <Link
                  to="/dashboard/professional"
                  className="text-sm font-semibold text-white hover:text-[#CFEAE0] inline-flex items-center gap-1"
                >
                  View pro dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs text-[#CFEAE0]/75 mt-4">
                Direct founder contact · No recurring subscription
              </p>
            </Reveal>
          </Parallax>
        </div>
      </section>

      {/* Interactive Scope & Equity Breakdown (Upfront terms) */}
      <section className="py-20 sm:py-28 bg-[#F3F7F6] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#131B2B] tracking-[-0.03em]">
                Preview typical equity splits.
              </h2>
              <p className="text-sm sm:text-base text-slate-700 mt-3 leading-relaxed">
                Pick a weekend scope to see milestone vesting splits and the full fee breakdown upfront.
              </p>

              <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Select project duration">
                {scopeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selectedScope === option.id}
                    onClick={() => setSelectedScope(option.id)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-lg border text-left transition-colors ${
                      selectedScope === option.id
                        ? 'border-[#2F4A63] bg-white text-[#131B2B]'
                        : 'border-slate-300/80 bg-transparent text-slate-700 hover:bg-white'
                    }`}
                  >
                    <div>
                      <span className="text-sm font-semibold block">{option.title}</span>
                      <span className="text-xs text-slate-600">{option.hours}</span>
                    </div>
                    <span className="font-display text-sm font-bold text-[#2F4A63] tabular-nums">
                      {option.equity}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#131B2B] text-white border border-[#2F4A63] rounded-xl p-6 sm:p-9 shadow-[0_18px_40px_-18px_rgba(19,27,43,0.32)]">
                <div className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-[#2F4A63]">
                  <div>
                    <span className="text-xs font-medium text-[#CFEAE0]/80">
                      Suggested equity offer
                    </span>
                    <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#CFEAE0] tabular-nums mt-1">
                      {activeScope.equity}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-xs font-medium text-[#CFEAE0]/80">
                      Completion fee
                    </span>
                    <div className="font-display text-2xl font-bold text-white tabular-nums mt-1">
                      $29.00
                    </div>
                  </div>
                </div>

                <div className="py-6 border-b border-[#2F4A63]">
                  <h3 className="text-xs font-semibold text-[#CFEAE0]/80 mb-3">
                    Milestone schedule
                  </h3>
                  <div className="divide-y divide-[#2F4A63]/70">
                    {activeScope.splits.map((s) => (
                      <div
                        key={s.step}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <span className="font-medium text-white">{s.step}</span>
                        <div className="flex items-center gap-4 tabular-nums">
                          <span className="text-xs text-[#CFEAE0]/75">{s.share}</span>
                          <span className="font-semibold text-[#CFEAE0]">{s.pct}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#CFEAE0]/85">
                  <span>
                    Listing fee: <strong className="text-white">$0.00</strong> · Subscription: <strong className="text-white">$0.00</strong>
                  </span>
                  <Link
                    to="/post-project"
                    className="text-sm font-semibold text-[#CFEAE0] hover:text-white inline-flex items-center gap-1"
                  >
                    Draft a project brief
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Footer (Wellfound-style structured navigation) */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-6 h-6 rounded bg-[#131B2B] text-[#CFEAE0] flex items-center justify-center font-display font-bold text-xs">
                S
              </div>
              <span className="font-display font-bold text-[#131B2B]">SideStake</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
              Weekend-scoped startup projects traded for fixed equity stakes. $29 flat fee only on completion.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#131B2B] mb-3">Marketplace</h3>
            <ul className="space-y-2 text-slate-600">
              <li><Link to="/projects" className="hover:text-[#131B2B]">Browse projects</Link></li>
              <li><Link to="/professionals" className="hover:text-[#131B2B]">Browse talent</Link></li>
              <li><Link to="/post-project" className="hover:text-[#131B2B]">Post a project</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#131B2B] mb-3">Dashboards</h3>
            <ul className="space-y-2 text-slate-600">
              <li><Link to="/dashboard/founder" className="hover:text-[#131B2B]">Founder dashboard</Link></li>
              <li><Link to="/dashboard/professional" className="hover:text-[#131B2B]">Professional dashboard</Link></li>
              <li><Link to="/settings" className="hover:text-[#131B2B]">Account settings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#131B2B] mb-3">Account</h3>
            <ul className="space-y-2 text-slate-600">
              <li><Link to="/login" className="hover:text-[#131B2B]">Sign in</Link></li>
              <li><Link to="/signup" className="hover:text-[#131B2B]">Create account</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 py-5">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-600">
            <span>© {new Date().getFullYear()} SideStake</span>
            <span>Clear deliverables · Fixed equity · No recurring fees</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
