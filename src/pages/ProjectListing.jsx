import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MagnifyingGlass as Search, Funnel as Filter, Clock, MapPin, Code, Palette, Briefcase, ShieldCheck as Shield, TrendUp as TrendingUp, Star, SignOut } from '@phosphor-icons/react';
import UserAvatar from '../components/ui/UserAvatar';
import { useAuth } from '../hooks/useAuth.jsx';

function ProjectListing() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isInitializing, logout } = useAuth();
  const dashboardPath =
    user?.role === 'founder' ? '/dashboard/founder' : '/dashboard/professional';

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };
  const [filters, setFilters] = useState({
    category: 'all',
    stage: 'all',
    equity: 'all',
    search: ''
  });

  const projects = [
    {
      id: 1,
      title: 'Simple Analytics Dashboard',
      company: 'DataFlow',
      description: 'Build basic React dashboard with 3-4 chart types and simple auth. Weekend-scoped project with clear deliverables.',
      equity: '0.2%',
      timeCommitment: '~2 weekends',
      totalHours: '12-16 hours',
      stage: 'MVP',
      category: 'Frontend',
      tags: ['React', 'Charts', 'Auth'],
      location: 'Remote',
      posted: '2 days ago',
      applicants: 12,
      icon: Code,
      urgent: false,
      weekendScope: true
    },
    {
      id: 2,
      title: 'Logo + Landing Page Design',
      company: 'GreenTech Solutions',
      description: 'Create logo, basic brand colors, and single landing page design. Perfect weekend project for designers.',
      equity: '0.15%',
      timeCommitment: '~1 weekend',
      totalHours: '8-10 hours',
      stage: 'Idea',
      category: 'Design',
      tags: ['Logo', 'Landing Page', 'Figma'],
      location: 'Remote',
      posted: '1 day ago',
      applicants: 8,
      icon: Palette,
      urgent: true,
      weekendScope: true
    },
    {
      id: 3,
      title: 'Email Sequence Setup',
      company: 'B2B Connect',
      description: 'Set up 5-email drip sequence in ConvertKit with basic automation. Scoped weekend task.',
      equity: '0.25%',
      timeCommitment: '~1 weekend',
      totalHours: '6-8 hours',
      stage: 'Revenue',
      category: 'Marketing',
      tags: ['Email', 'ConvertKit', 'Automation'],
      location: 'Remote',
      posted: '3 days ago',
      applicants: 15,
      icon: Briefcase,
      urgent: false,
      weekendScope: true
    },
    {
      id: 4,
      title: 'Basic Auth Implementation',
      company: 'FinanceAI',
      description: 'Add login/signup flow with JWT tokens. Simple weekend security task with clear scope.',
      equity: '0.18%',
      timeCommitment: '~2 weekends',
      totalHours: '10-14 hours',
      stage: 'MVP',
      category: 'Backend',
      tags: ['Auth', 'JWT', 'Security'],
      location: 'Remote',
      posted: '1 week ago',
      applicants: 6,
      icon: Shield,
      urgent: false,
      weekendScope: true
    },
    {
      id: 5,
      title: 'Analytics Integration',
      company: 'SaaS Starter',
      description: 'Set up Mixpanel tracking for 5 key events. Weekend-sized analytics project.',
      equity: '0.12%',
      timeCommitment: '~1 weekend',
      totalHours: '6-8 hours',
      stage: 'MVP',
      category: 'Analytics',
      tags: ['Mixpanel', 'Events', 'Tracking'],
      location: 'Remote',
      posted: '4 days ago',
      applicants: 10,
      icon: TrendingUp,
      urgent: false,
      weekendScope: true
    },
    {
      id: 6,
      title: 'React Native Wireframe',
      company: 'HealthTracker',
      description: 'Build clickable prototype with 4-5 screens and basic navigation. Perfect weekend mobile task.',
      equity: '0.16%',
      timeCommitment: '~2 weekends',
      totalHours: '12-15 hours',
      stage: 'Idea',
      category: 'Mobile',
      tags: ['React Native', 'Prototype', 'Navigation'],
      location: 'Remote',
      posted: '5 days ago',
      applicants: 9,
      icon: Code,
      urgent: true,
      weekendScope: true
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         project.company.toLowerCase().includes(filters.search.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(filters.search.toLowerCase()));
    const matchesCategory = filters.category === 'all' || project.category === filters.category;
    const matchesStage = filters.stage === 'all' || project.stage === filters.stage;
    
    const equityNum = parseFloat(project.equity.replace('%', ''));
    const matchesEquity = filters.equity === 'all' || 
                         (filters.equity === 'low' && equityNum >= 0.1 && equityNum <= 0.15) ||
                         (filters.equity === 'mid' && equityNum >= 0.16 && equityNum <= 0.25) ||
                         (filters.equity === 'high' && equityNum >= 0.26 && equityNum <= 0.5);
    
    return matchesSearch && matchesCategory && matchesStage && matchesEquity;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#2F4A63] flex items-center justify-center text-white font-semibold text-sm">
                S
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">SideStake</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
              {isInitializing ? null : isAuthenticated ? (
                <>
                  <Link
                    to="/post-project"
                    className="bg-[#2F4A63] text-white px-3 py-2 sm:px-4 rounded-lg hover:bg-[#131B2B] font-medium text-sm"
                  >
                    <span className="hidden sm:inline">Post Project</span>
                    <span className="sm:hidden">Post</span>
                  </Link>
                  <Link
                    to={dashboardPath}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-[#131B2B]"
                  >
                    <UserAvatar user={user} size="sm" />
                    <span className="hidden md:inline max-w-[140px] truncate">{user.name}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-[#131B2B] border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <SignOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Log out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900 font-medium text-sm sm:text-base"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-[#2F4A63] text-white px-3 py-2 sm:px-4 rounded-lg hover:bg-[#131B2B] font-medium text-sm sm:text-base"
                  >
                    <span className="hidden sm:inline">Post Project</span>
                    <span className="sm:hidden">Post</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Weekend Stakes</h1>
          <p className="text-sm sm:text-base text-gray-600">Scoped projects you can complete in 6-16 hours for tiny equity stakes</p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Weekend-sized only</span>
              <span className="sm:hidden">Weekend-sized</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span>0.1% - 0.5% equity</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">No full-time commitment</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 lg:sticky lg:top-24">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </h3>
              
              {/* Search */}
              <div className="mb-4 sm:mb-6">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5B91A3] focus:border-transparent transition-all duration-200 text-sm"
                  />
                </div>
              </div>

              {/* Mobile: Horizontal Filter Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-3 lg:gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5B91A3] focus:border-transparent transition-all duration-200 text-sm"
                  >
                    <option value="all">All Categories</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Backend">Backend</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Mobile">Mobile</option>
                  </select>
                </div>

                {/* Stage Filter */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Stage</label>
                  <select
                    value={filters.stage}
                    onChange={(e) => setFilters(prev => ({ ...prev, stage: e.target.value }))}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5B91A3] focus:border-transparent transition-all duration-200 text-sm"
                  >
                    <option value="all">All Stages</option>
                    <option value="Idea">Idea</option>
                    <option value="MVP">MVP</option>
                    <option value="Revenue">Revenue</option>
                  </select>
                </div>

                {/* Equity Range Filter */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Equity Range</label>
                  <select
                    value={filters.equity}
                    onChange={(e) => setFilters(prev => ({ ...prev, equity: e.target.value }))}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5B91A3] focus:border-transparent transition-all duration-200 text-sm"
                  >
                    <option value="all">All Ranges</option>
                    <option value="low">0.1% - 0.15%</option>
                    <option value="mid">0.16% - 0.25%</option>
                    <option value="high">0.26% - 0.5%</option>
                  </select>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="pt-4 border-t border-gray-100 mt-4 sm:mt-6">
                <div className="text-xs sm:text-sm text-gray-600">
                  <div className="flex justify-between mb-2">
                    <span>Total Projects</span>
                    <span className="font-medium">{projects.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Filtered Results</span>
                    <span className="font-medium">{filteredProjects.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="lg:col-span-3">
            <div className="grid gap-4 sm:gap-6">
              {filteredProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <div 
                    key={project.id} 
                    className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-3 sm:gap-4">
                      <div className="flex items-start gap-3 sm:gap-4 flex-1">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{project.title}</h3>
                            {project.urgent && (
                              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium self-start">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{project.company}</p>
                          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span className="hidden sm:inline">{project.totalHours}</span>
                              <span className="sm:hidden">{project.timeCommitment}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {project.location}
                            </span>
                            <span>{project.posted}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
                        <div className="text-lg font-bold text-[#2F4A63]">{project.equity}</div>
                        <div className="text-xs text-gray-500">{project.applicants} applicants</div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-700 mb-4 leading-relaxed">{project.description}</p>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {project.weekendScope && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                            <span className="hidden sm:inline">Weekend Scope</span>
                            <span className="sm:hidden">Weekend</span>
                          </span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          project.stage === 'Idea' ? 'bg-orange-100 text-orange-700' :
                          project.stage === 'MVP' ? 'bg-[#CFEAE0]/50 text-[#131B2B]' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {project.stage}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                          {project.category}
                        </span>
                        {project.tags.slice(0, 1).map(tag => (
                          <span key={tag} className="text-xs bg-[#CFEAE0]/50 text-[#2F4A63] px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/projects/${project.id}`}
                        className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm self-start sm:self-auto"
                      >
                        <span className="hidden sm:inline">View Details</span>
                        <span className="sm:hidden">View</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            )}

            {/* Pagination */}
            {filteredProjects.length > 0 && (
              <div className="mt-8 px-4 sm:px-0">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600">
                    Showing <span className="font-medium">1-{Math.min(6, filteredProjects.length)}</span> of{' '}
                    <span className="font-medium">{filteredProjects.length}</span> projects
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                      Previous
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-white bg-[#2F4A63] border border-blue-600 rounded-lg">
                      1
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                      2
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Bottom Padding */}
      <div className="pb-8"></div>
    </div>
  );
}



export default ProjectListing;