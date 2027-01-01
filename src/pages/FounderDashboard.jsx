import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Eye, Users, Clock, CheckCircle, WarningCircle as AlertCircle, TrendUp as TrendingUp, CalendarBlank as Calendar, PencilSimple as Edit, Trash as Trash2, List as Menu, X, SignOut } from '@phosphor-icons/react';
import { useAuth } from '../hooks/useAuth.jsx';
import UserAvatar from '../components/ui/UserAvatar';

function FounderDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('projects');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const initials = user?.name
    ? user.name.split(/\s+/).map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'SS';

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const projects = [
    {
      id: 1,
      title: 'Simple Analytics Dashboard',
      equity: '0.2%',
      status: 'active',
      applicants: 12,
      timeframe: '~2 weekends',
      posted: '3 days ago',
      category: 'Frontend'
    },
    {
      id: 2,
      title: 'Logo + Landing Page Design',
      equity: '0.15%',
      status: 'in_progress',
      applicants: 8,
      timeframe: '~1 weekend',
      posted: '1 week ago',
      category: 'Design',
      collaborator: 'Sarah Kim'
    },
    {
      id: 3,
      title: 'Email Sequence Setup',
      equity: '0.25%',
      status: 'completed',
      applicants: 15,
      timeframe: '~1 weekend',
      posted: '2 weeks ago',
      category: 'Marketing',
      collaborator: 'Mike Chen'
    }
  ];

  const collaborators = [
    {
      name: 'Sarah Kim',
      role: 'Designer',
      project: 'Logo + Landing Page Design',
      equity: '0.15%',
      progress: 75,
      status: 'active'
    },
    {
      name: 'Mike Chen',
      role: 'Marketing Specialist',
      project: 'Email Sequence Setup',
      equity: '0.25%',
      progress: 100,
      status: 'completed'
    }
  ];

  const stats = {
    totalProjects: 3,
    activeProjects: 1,
    completedProjects: 1,
    totalEquityGiven: '0.6%',
    totalApplicants: 35
  };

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
                <Link to="/professionals" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Browse Professionals
                </Link>
                <Link to="/dashboard/professional" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Pro Dashboard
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Founder Dashboard</h1>
          <p className="text-gray-600">Manage your weekend projects and equity collaborations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalProjects}</div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-[#2F4A63] mb-1">{stats.activeProjects}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-green-700 mb-1">{stats.completedProjects}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalEquityGiven}</div>
            <div className="text-sm text-gray-600">Equity Given</div>
          </div>
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalApplicants}</div>
            <div className="text-sm text-gray-600">Total Applicants</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-4 sm:space-x-8 px-4 sm:px-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'projects'
                    ? 'border-[#2F4A63] text-[#2F4A63]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                My Projects
              </button>
              <button
                onClick={() => setActiveTab('collaborators')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'collaborators'
                    ? 'border-[#2F4A63] text-[#2F4A63]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Collaborators
              </button>
            </nav>
          </div>

          <div className="p-4 sm:p-6">
            {activeTab === 'projects' && (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
                  <h2 className="text-lg font-semibold text-gray-900">Your Projects</h2>
                  <Link
                    to="/post-project"
                    className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Post New Project
                  </Link>
                </div>

                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-gray-300 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.title}</h3>
                          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {project.timeframe}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {project.applicants} applicants
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {project.posted}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold text-[#2F4A63]">{project.equity}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === 'active' ? 'bg-[#CFEAE0] text-[#2F4A63]' :
                            project.status === 'in_progress' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {project.status === 'active' ? 'Active' :
                             project.status === 'in_progress' ? 'In Progress' : 'Completed'}
                          </span>
                        </div>
                      </div>

                      {project.collaborator && (
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Working with:</div>
                          <div className="font-medium text-gray-900">{project.collaborator}</div>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            {project.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" aria-label={`Edit ${project.title}`} className="p-2 text-gray-500 hover:text-gray-900 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button type="button" aria-label={`Delete ${project.title}`} className="p-2 text-gray-500 hover:text-red-700 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <Link
                            to={`/projects/${project.id}`}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'collaborators' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Active Collaborators</h2>
                  <p className="text-sm text-gray-600">Weekend professionals working on your projects</p>
                </div>

                <div className="space-y-4">
                  {collaborators.map((collaborator, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-[#CFEAE0] rounded-full flex items-center justify-center text-[#2F4A63] font-semibold">
                            {collaborator.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{collaborator.name}</h3>
                            <p className="text-sm text-gray-600 mb-1">{collaborator.role}</p>
                            <p className="text-sm text-gray-500">Working on: {collaborator.project}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-[#2F4A63] mb-1">{collaborator.equity}</div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            collaborator.status === 'active' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {collaborator.status === 'active' ? 'In Progress' : 'Completed'}
                          </span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{collaborator.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#2F4A63] h-2 rounded-full transition-all duration-300"
                            style={{ width: `${collaborator.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#2F4A63] font-medium text-sm">
                          {collaborator.status === 'active' ? 'Mark Complete' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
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
                to="/professionals" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Browse Professionals
              </Link>
              <Link 
                to="/dashboard/professional" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Pro Dashboard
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
                  setSidebarOpen(false);
                  handleLogout();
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
  );
}

export default FounderDashboard;