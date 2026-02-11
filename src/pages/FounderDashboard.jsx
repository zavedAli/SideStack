import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Users, Clock, CheckCircle, AlertCircle, TrendingUp, Calendar, Edit, Trash2, Menu, X } from 'lucide-react';

function FounderDashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white font-bold text-sm">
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
              </div>
              <button className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                JD
              </button>
              <button 
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Founder Dashboard</h1>
          <p className="text-gray-600">Manage your weekend projects and equity collaborations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200 animate-fade-in hover-lift">
            <div className="text-2xl font-bold text-gray-900 mb-1">{stats.totalProjects}</div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in hover-lift" style={{ animationDelay: '100ms' }}>
            <div className="text-2xl font-bold text-blue-600 mb-1">{stats.activeProjects}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in hover-lift" style={{ animationDelay: '200ms' }}>
            <div className="text-2xl font-bold text-green-600 mb-1">{stats.completedProjects}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in hover-lift" style={{ animationDelay: '300ms' }}>
            <div className="text-2xl font-bold text-purple-600 mb-1">{stats.totalEquityGiven}</div>
            <div className="text-sm text-gray-600">Equity Given</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in hover-lift" style={{ animationDelay: '400ms' }}>
            <div className="text-2xl font-bold text-orange-600 mb-1">{stats.totalApplicants}</div>
            <div className="text-sm text-gray-600">Total Applicants</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 animate-fade-in" style={{ animationDelay: '500ms' }}>
          <div className="border-b border-gray-200">
            <nav className="flex space-x-4 sm:space-x-8 px-4 sm:px-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'projects'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                My Projects
              </button>
              <button
                onClick={() => setActiveTab('collaborators')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'collaborators'
                    ? 'border-blue-500 text-blue-600'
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
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm hover-glow inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Post New Project
                  </Link>
                </div>

                <div className="space-y-4">
                  {projects.map((project, index) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-blue-200 transition-all duration-200 hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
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
                          <span className="text-lg font-bold text-blue-600">{project.equity}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === 'active' ? 'bg-blue-100 text-blue-700' :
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
                          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200">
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
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-blue-200 transition-all duration-200 hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                            {collaborator.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{collaborator.name}</h3>
                            <p className="text-sm text-gray-600 mb-1">{collaborator.role}</p>
                            <p className="text-sm text-gray-500">Working on: {collaborator.project}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-blue-600 mb-1">{collaborator.equity}</div>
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
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${collaborator.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm">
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
          <div className="fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-semibold text-gray-900">Menu</span>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-gray-600">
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
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

export default FounderDashboard;