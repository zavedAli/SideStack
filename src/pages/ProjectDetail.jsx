import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users, Calendar, Star, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { AuthModal } from '../components';

function ProjectDetail() {
  const { id } = useParams();
  const [authModal, setAuthModal] = useState({ isOpen: false, defaultTab: 'signup' });

  const openAuthModal = (tab = 'signup') => {
    setAuthModal({ isOpen: true, defaultTab: tab });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, defaultTab: 'signup' });
  };

  // Mock project data - in real app, fetch by ID
  const project = {
    id: parseInt(id),
    title: 'Simple Analytics Dashboard',
    company: 'DataFlow',
    companyLogo: 'DF',
    description: 'Build a basic React dashboard with 3-4 chart types and simple login. Perfect weekend project with clear scope and deliverables.',
    fullDescription: `We need a weekend developer to build a simple analytics dashboard for our bootstrapped startup. This is a scoped project that can be completed in 2 weekends.

The scope includes: basic React layout, 3-4 chart components using Chart.js, simple login/logout, and responsive design. No complex features - just a clean, functional dashboard.

Perfect for someone who wants to earn a small equity stake while keeping their day job. Clear deliverables, no ongoing commitment after completion.`,
    equity: '0.2%',
    equityValue: '$300 - $600',
    timeCommitment: '~2 weekends',
    totalHours: '12-16 hours',
    stage: 'MVP',
    category: 'Frontend Development',
    tags: ['React', 'Charts', 'Auth', 'Weekend Scope'],
    location: 'Remote',
    posted: '2 days ago',
    deadline: 'Apply by Dec 15, 2024',
    applicants: 12,
    founder: {
      name: 'Sarah Chen',
      title: 'Founder & CEO',
      avatar: 'SC',
      experience: '5+ years in analytics',
      previousCompany: 'Ex-Google'
    },
    requirements: [
      '2+ years of React experience',
      'Experience with Chart.js or similar',
      'Basic authentication knowledge',
      'Weekend availability',
      'Can work independently'
    ],
    deliverables: [
      'Clean dashboard layout with sidebar nav',
      'Simple login/logout functionality',
      '3-4 interactive charts (bar, line, pie)',
      'Responsive design for mobile/desktop',
      'Basic error handling and loading states'
    ],
    milestones: [
      { task: 'Dashboard layout + navigation', timeline: 'Weekend 1', payment: '40% of equity' },
      { task: 'Charts + auth integration', timeline: 'Weekend 2', payment: '40% of equity' },
      { task: 'Polish + responsive design', timeline: 'Final review', payment: '20% of equity' }
    ],
    companyInfo: {
      founded: '2024',
      employees: '2-3',
      funding: 'Bootstrapped',
      revenue: 'Pre-revenue',
      website: 'dataflow.com'
    },
    weekendScope: true
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/projects" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:translate-x-1">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
              <span className="text-xl font-bold text-gray-900">SideStake</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Header */}
            <div className="bg-white rounded-xl p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-200 animate-fade-in hover-lift">
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg">
                  {project.companyLogo}
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h1>
                  <p className="text-lg text-gray-600 mb-3">{project.company}</p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {project.timeCommitment}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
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
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{project.equity}</div>
                  <div className="text-sm text-gray-500">{project.equityValue}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project.stage === 'Idea' ? 'bg-orange-100 text-orange-700' :
                  project.stage === 'MVP' ? 'bg-purple-100 text-purple-700' :
                  'bg-emerald-100 text-emerald-700'
                }`}>
                  {project.stage} Stage
                </span>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                  {project.category}
                </span>
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed">{project.description}</p>
            </div>

            {/* Project Details */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '100ms' }}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Project Details</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{project.fullDescription}</p>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '200ms' }}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-3">
                {project.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 transition-all duration-200 hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '300ms' }}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Deliverables</h2>
              <ul className="space-y-3">
                {project.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start gap-3 transition-all duration-200 hover:translate-x-1">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mt-0.5 flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Milestones */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '400ms' }}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Milestones & Equity Distribution</h2>
              <div className="space-y-4">
                {project.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg transition-all duration-200 hover:bg-gray-100 hover:shadow-sm">
                    <div>
                      <h4 className="font-medium text-gray-900">{milestone.task}</h4>
                      <p className="text-sm text-gray-600">{milestone.timeline}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-blue-600">{milestone.payment}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Apply Card */}
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 lg:sticky lg:top-8 animate-fade-in hover-lift hover-glow z-10">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-blue-600 mb-1">{project.equity} equity</div>
                <div className="text-sm text-gray-500 mb-2">Est. value: {project.equityValue}</div>
                <div className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full mb-4 inline-block">
                  Weekend Scope Project
                </div>
                <div className="flex items-center justify-center gap-1 text-sm text-amber-600 mb-4">
                  <AlertCircle className="w-4 h-4" />
                  <span>{project.deadline}</span>
                </div>
              </div>
              
              <button 
                onClick={() => openAuthModal('signup')}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 mb-3 hover-glow"
              >
                Apply for This Project
              </button>
              
              <button className="w-full py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400">
                Save Project
              </button>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Time Commitment</span>
                  <span className="font-medium">{project.totalHours}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Weekends Needed</span>
                  <span className="font-medium">{project.timeCommitment}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Project Type</span>
                  <span className="font-medium">{project.category}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Applicants</span>
                  <span className="font-medium">{project.applicants}</span>
                </div>
              </div>
            </div>

            {/* Founder Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '100ms' }}>
              <h3 className="font-semibold text-gray-900 mb-4">About the Founder</h3>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  {project.founder.avatar}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{project.founder.name}</h4>
                  <p className="text-sm text-gray-600">{project.founder.title}</p>
                  <p className="text-sm text-gray-500">{project.founder.previousCompany}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-gray-600 ml-2">4.9 (12 reviews)</span>
              </div>
              <p className="text-sm text-gray-600">{project.founder.experience}</p>
            </div>

            {/* Company Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-fade-in transition-all duration-300 hover:shadow-md" style={{ animationDelay: '200ms' }}>
              <h3 className="font-semibold text-gray-900 mb-4">Company Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Founded</span>
                  <span className="font-medium">{project.companyInfo.founded}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Team Size</span>
                  <span className="font-medium">{project.companyInfo.employees}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Funding</span>
                  <span className="font-medium">{project.companyInfo.funding}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue</span>
                  <span className="font-medium">{project.companyInfo.revenue}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <Shield className="w-4 h-4" />
                  <span>Verified Company</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        defaultTab={authModal.defaultTab}
      />
    </div>
  );
}

export default ProjectDetail;