import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Users,
  CalendarBlank as Calendar,
  ShieldCheck as Shield,
  CheckCircle,
  WarningCircle as AlertCircle
} from '@phosphor-icons/react';
import { formatEquity, useProject } from '../lib/projects.js';
import { useApplyToProject } from '../lib/marketplace.js';
import { useAuth } from '../hooks/useAuth.jsx';
import UserAvatar from '../components/ui/UserAvatar';
import { useToast } from '../components/ui/ToastProvider.jsx';

function ProjectDetail() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const toast = useToast();
  const { data, isLoading, isError, error } = useProject(id);
  const applyMutation = useApplyToProject(id);
  const [pitch, setPitch] = useState('');
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);
  const project = data?.project;

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyError('');
    if (pitch.trim().length < 10) {
      const msg = 'Write at least 10 characters explaining why you are a good fit.';
      setApplyError(msg);
      toast.warning(msg);
      return;
    }
    try {
      await applyMutation.mutateAsync(pitch.trim());
      setApplySuccess(true);
      setPitch('');
      toast.success('Application sent.');
    } catch (err) {
      const msg = err.message || 'Could not submit application.';
      setApplyError(msg);
      toast.error(msg);
    }
  };

  const header = (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/projects" className="flex items-center gap-2 text-slate-700 hover:text-[#131B2B] text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2F4A63] flex items-center justify-center text-white font-semibold text-sm">
              S
            </div>
            <span className="text-lg font-bold text-[#131B2B]">SideStake</span>
          </Link>
        </div>
      </div>
    </header>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7FAFB]">
        {header}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-8 border border-slate-200 space-y-4">
              <div className="h-7 w-1/2 bg-slate-200 rounded" />
              <div className="h-4 w-1/4 bg-slate-100 rounded" />
              <div className="h-20 w-full bg-slate-100 rounded" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-slate-200 h-64" />
        </div>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen bg-[#F7FAFB]">
        {header}
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-xl border border-slate-200 p-10">
            <h1 className="text-xl font-bold text-[#131B2B] mb-2">Project not found</h1>
            <p className="text-sm text-slate-600 mb-6">
              {error?.message || 'This project may have been removed or the link is invalid.'}
            </p>
            <Link
              to="/projects"
              className="inline-block px-5 py-2.5 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
            >
              Browse open projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === project.founderId;

  return (
    <div className="min-h-screen bg-[#F7FAFB]">
      {header}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-5">
                <div>
                  <h1 className="text-2xl font-bold text-[#131B2B] mb-1">{project.title}</h1>
                  <p className="text-base text-slate-600 mb-3">{project.company}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {project.timeHours} ({project.timeframe})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      Remote
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="w-4 h-4" />
                      {project.applicantCount} {project.applicantCount === 1 ? 'applicant' : 'applicants'}
                    </span>
                    {project.deadline && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Apply by {project.deadline}
                      </span>
                    )}
                  </div>
                </div>
                <div className="sm:text-right flex-shrink-0">
                  <div className="text-2xl font-bold text-[#2F4A63] tabular-nums">
                    {formatEquity(project.equityPct)}
                  </div>
                  <div className="text-xs text-slate-600">fixed equity</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-[#CFEAE0]/70 text-[#131B2B]">
                  {project.stage} Stage
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 capitalize">
                  {project.status.replace('_', ' ')}
                </span>
              </div>

              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            {project.requirements?.length > 0 && (
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
                <h2 className="text-lg font-bold text-[#131B2B] mb-4">Requirements</h2>
                <ul className="space-y-2.5">
                  {project.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle className="w-5 h-5 text-[#2F4A63] mt-0.5 flex-shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.deliverables?.length > 0 && (
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
                <h2 className="text-lg font-bold text-[#131B2B] mb-4">Deliverables</h2>
                <ol className="space-y-2.5">
                  {project.deliverables.map((deliverable, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="w-6 h-6 bg-[#CFEAE0] text-[#131B2B] rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 tabular-nums">
                        {index + 1}
                      </span>
                      <span className="mt-0.5">{deliverable}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.milestones?.length > 0 && (
              <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
                <h2 className="text-lg font-bold text-[#131B2B] mb-4">Milestones & Equity Split</h2>
                <div className="space-y-3">
                  {project.milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center justify-between gap-4 p-4 bg-[#F7FAFB] border border-slate-200 rounded-lg"
                    >
                      <div>
                        <h3 className="text-sm font-semibold text-[#131B2B]">{milestone.title}</h3>
                        <p className="text-xs text-slate-600 mt-0.5">{milestone.timeline}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#2F4A63] tabular-nums whitespace-nowrap">
                        {parseFloat(milestone.equitySharePct)}% of equity
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 lg:sticky lg:top-8">
              <div className="text-center mb-5">
                <div className="text-2xl font-bold text-[#2F4A63] tabular-nums">
                  {formatEquity(project.equityPct)} equity
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  $0 to apply · $29 flat fee only on completion
                </p>
                {project.deadline && (
                  <div className="flex items-center justify-center gap-1 text-xs text-amber-800 mt-3">
                    <AlertCircle className="w-4 h-4" />
                    <span>Apply by {project.deadline}</span>
                  </div>
                )}
              </div>

              {isOwner ? (
                <Link
                  to="/dashboard/founder"
                  className="block text-center w-full py-2.5 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] text-sm"
                >
                  Manage in Dashboard
                </Link>
              ) : isAuthenticated && user?.role === 'founder' ? (
                <p className="text-xs text-slate-600 text-center bg-slate-50 border border-slate-200 rounded-lg p-3">
                  Only weekend professional accounts can apply to projects.
                </p>
              ) : isAuthenticated ? (
                applySuccess ? (
                  <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-sm text-emerald-950 text-center">
                    <p className="font-semibold">Application sent</p>
                    <Link
                      to="/dashboard/professional"
                      className="text-xs font-medium text-emerald-800 hover:underline mt-1 inline-block"
                    >
                      Track in your dashboard
                    </Link>
                  </div>
                ) : project.status !== 'open' ? (
                  <p className="text-xs text-slate-600 text-center bg-slate-50 border border-slate-200 rounded-lg p-3">
                    This project is no longer accepting applications.
                  </p>
                ) : (
                  <form onSubmit={handleApply} className="space-y-3">
                    <div>
                      <label htmlFor="apply-pitch" className="block text-xs font-medium text-slate-800 mb-1.5">
                        Short pitch (min 10 characters)
                      </label>
                      <textarea
                        id="apply-pitch"
                        rows={3}
                        value={pitch}
                        onChange={(e) => {
                          setPitch(e.target.value);
                          if (applyError) setApplyError('');
                        }}
                        placeholder="Share relevant experience and when you can start..."
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:border-[#2F4A63]"
                        required
                      />
                    </div>
                    {applyError && (
                      <p role="alert" className="text-xs text-red-700">{applyError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={applyMutation.isPending}
                      className="w-full py-2.5 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {applyMutation.isPending ? 'Sending application...' : 'Submit application'}
                    </button>
                  </form>
                )
              ) : (
                <Link
                  to="/signup"
                  className="block text-center w-full py-2.5 bg-[#2F4A63] text-white font-semibold rounded-lg hover:bg-[#131B2B] text-sm"
                >
                  Sign up to Apply
                </Link>
              )}

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Time Commitment</span>
                  <span className="font-medium text-[#131B2B]">{project.timeHours}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Window</span>
                  <span className="font-medium text-[#131B2B]">{project.timeframe}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Category</span>
                  <span className="font-medium text-[#131B2B]">{project.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Applicants</span>
                  <span className="font-medium text-[#131B2B] tabular-nums">{project.applicantCount}</span>
                </div>
              </div>
            </div>

            {project.founder && (
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h2 className="font-semibold text-[#131B2B] mb-4">About the Founder</h2>
                <div className="flex items-center gap-3 mb-3">
                  <UserAvatar
                    user={{ name: project.founder.name, avatarUrl: project.founder.avatarUrl }}
                    size="md"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-[#131B2B]">{project.founder.name}</h3>
                    <p className="text-xs text-slate-600">
                      {project.founder.companyName || project.company}
                    </p>
                  </div>
                </div>
                {project.founder.bio && (
                  <p className="text-sm text-slate-600 mb-3">{project.founder.bio}</p>
                )}
                <div className="flex items-center gap-1.5 text-xs text-[#2F4A63] pt-3 border-t border-slate-100">
                  <Shield className="w-4 h-4" />
                  <span>Founder account</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetail;
