import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MagnifyingGlass as Search, Clock, TrendUp as TrendingUp, CheckCircle, CalendarBlank as Calendar, Eye, Star, Briefcase, CaretLeft as ChevronLeft, CaretRight as ChevronRight, List as Menu, X, SignOut } from '@phosphor-icons/react'
import { useAuth } from '../hooks/useAuth.jsx'
import UserAvatar from '../components/ui/UserAvatar'

function ProfessionalDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('available')
  const [currentPage, setCurrentPage] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const itemsPerPage = 5

  const initials = user?.name
    ? user.name.split(/\s+/).map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'SS'

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const availableProjects = [
    {
      id: 1,
      title: 'React Native Wireframe',
      company: 'HealthTracker',
      equity: '0.16%',
      timeframe: '~2 weekends',
      hours: '12-15 hours',
      category: 'Mobile',
      tags: ['React Native', 'Prototype'],
      posted: '2 days ago',
      urgent: false
    },
    {
      id: 2,
      title: 'Analytics Integration',
      company: 'SaaS Starter',
      equity: '0.12%',
      timeframe: '~1 weekend',
      hours: '6-8 hours',
      category: 'Analytics',
      tags: ['Mixpanel', 'Events'],
      posted: '1 day ago',
      urgent: true
    },
    {
      id: 3,
      title: 'Basic Auth Implementation',
      company: 'FinanceAI',
      equity: '0.18%',
      timeframe: '~2 weekends',
      hours: '10-14 hours',
      category: 'Backend',
      tags: ['Auth', 'JWT'],
      posted: '3 days ago',
      urgent: false
    }
  ];

  const myProjects = [
    {
      id: 1,
      title: 'Logo + Landing Page Design',
      company: 'GreenTech Solutions',
      equity: '0.15%',
      status: 'in_progress',
      progress: 75,
      deadline: '2 days',
      startDate: '1 week ago'
    },
    {
      id: 2,
      title: 'Email Sequence Setup',
      company: 'B2B Connect',
      equity: '0.25%',
      status: 'completed',
      progress: 100,
      completedDate: '1 week ago',
      rating: 5
    }
  ];

  const stats = {
    totalEarned: '0.4%',
    activeProjects: 1,
    completedProjects: 1,
    totalHours: 28,
    avgRating: 4.9
  }

  const totalPages = Math.ceil(availableProjects.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProjects = availableProjects.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#2F4A63] flex items-center justify-center text-white font-semibold text-sm">
                S
              </div>
              <span className="text-xl font-bold text-gray-900">SideStake</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <Link to="/projects" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Browse All Projects
                </Link>
                <Link to="/dashboard/founder" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Founder Dashboard
                </Link>
                <Link to="/settings" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Settings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-[#131B2B] px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <SignOut className="w-4 h-4" />
                  Log out
                </button>
              </div>
              <Link
                to="/settings"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-[#131B2B]"
              >
                <UserAvatar user={user} size="sm" />
                <span className="hidden sm:inline max-w-[140px] truncate">{user?.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation menu"
                className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Weekend Professional Dashboard</h1>
          <p className="text-gray-600">Find weekend projects and track your equity stakes</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-[#2F4A63] mb-1">{stats.totalEarned}</div>
            <div className="text-sm text-gray-600">Total Equity Earned</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.activeProjects}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-green-700 mb-1">{stats.completedProjects}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalHours}</div>
            <div className="text-sm text-gray-600">Weekend Hours</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="flex items-center gap-1 mb-1">
              <div className="text-2xl font-bold text-gray-900">{stats.avgRating}</div>
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            </div>
            <div className="text-sm text-gray-600">Avg Rating</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-4 sm:space-x-8 px-4 sm:px-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('available')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'available'
                    ? 'border-[#2F4A63] text-[#2F4A63]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Available Projects
              </button>
              <button
                onClick={() => setActiveTab('my-projects')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'my-projects'
                    ? 'border-[#2F4A63] text-[#2F4A63]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                My Projects
              </button>
            </nav>
          </div>

          <div className="p-4 sm:p-6">
            {activeTab === 'available' && (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
                  <h2 className="text-lg font-semibold text-gray-900">Weekend Projects for You</h2>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search projects..."
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5B91A3] focus:border-transparent transition-all duration-200"
                      />
                    </div>
                    <Link
                      to="/projects"
                      className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm"
                    >
                      View All
                    </Link>
                  </div>
                </div>

                <div className="space-y-4">
                  {paginatedProjects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-gray-300 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                            {project.urgent && (
                              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{project.company}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {project.hours}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {project.posted}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#2F4A63] mb-1">{project.equity}</div>
                          <div className="text-xs text-gray-500">{project.timeframe}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                            Weekend Scope
                          </span>
                          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            {project.category}
                          </span>
                          {project.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-xs bg-[#CFEAE0]/50 text-[#2F4A63] px-2 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/projects/${project.id}`}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View Details
                          </Link>
                          <Link
                            to={`/projects/${project.id}`}
                            className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm"
                          >
                            Apply Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-6">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-2 text-sm text-gray-600">
                      {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'my-projects' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Your Weekend Projects</h2>
                  <p className="text-sm text-gray-600">Track progress and manage your equity stakes</p>
                </div>

                <div className="space-y-4">
                  {myProjects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{project.company}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            {project.status === 'in_progress' && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                Due in {project.deadline}
                              </span>
                            )}
                            {project.status === 'completed' && (
                              <>
                                <span className="flex items-center gap-1">
                                  <CheckCircle className="w-4 h-4 text-green-500" />
                                  Completed {project.completedDate}
                                </span>
                                <div className="flex items-center gap-1">
                                  {[...Array(project.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#2F4A63] mb-1">{project.equity}</div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === 'in_progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {project.status === 'in_progress' ? 'In Progress' : 'Completed'}
                          </span>
                        </div>
                      </div>

                      {project.status === 'in_progress' && (
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#2F4A63] h-2 rounded-full transition-all duration-300"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                            Weekend Scope
                          </span>
                          {project.status === 'completed' && (
                            <span className="text-xs bg-[#CFEAE0] text-[#2F4A63] px-2 py-1 rounded-full font-medium">
                              Equity Vested
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {project.status === 'in_progress' && (
                            <button className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#2F4A63] font-medium text-sm">
                              Update Progress
                            </button>
                          )}
                          <Link
                            to={`/projects/${project.id}`}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2"
                          >
                            <Briefcase className="w-4 h-4" />
                            View Project
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {myProjects.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
                    <p className="text-gray-600 mb-4">Start earning equity by applying to weekend projects</p>
                    <Link
                      to="/projects"
                      className="px-6 py-3 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium"
                    >
                      Browse Projects
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-gray-900/40" onClick={() => setSidebarOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-semibold text-gray-900">Menu</span>
              <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close navigation menu" className="p-2 text-gray-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-4">
              <Link 
                to="/projects" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Browse All Projects
              </Link>
              <Link 
                to="/dashboard/founder" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Founder Dashboard
              </Link>
              <Link 
                to="/settings" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Settings
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false)
                  handleLogout()
                }}
                className="w-full flex items-center gap-2 py-2 text-left text-gray-700 hover:text-[#131B2B] font-medium border-t border-gray-200 pt-4 mt-2"
              >
                <SignOut className="w-4 h-4" />
                Log out
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProfessionalDashboard