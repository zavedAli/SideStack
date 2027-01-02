import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Users, Clock, Trash as Trash2, Check, X, PencilSimple as Pencil, CreditCard } from '@phosphor-icons/react';
import {
  useDeleteProject,
  useFounderDashboard,
  useUpdateApplicationStatus,
  useUpdateMilestoneStatus,
} from '../lib/marketplace.js';
import { formatEquity } from '../lib/projects.js';
import { useCreateCheckoutSession } from '../lib/payments.js';
import UserAvatar from '../components/ui/UserAvatar';
import { useToast } from '../components/ui/ToastProvider.jsx';

function FounderDashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  const [actionError, setActionError] = useState('');
  const toast = useToast();
  const { data, isLoading, isError, error, refetch } = useFounderDashboard();
  const updateStatus = useUpdateApplicationStatus();
  const updateMilestone = useUpdateMilestoneStatus();
  const deleteProject = useDeleteProject();
  const checkout = useCreateCheckoutSession();

  const handlePayCompletionFee = async (projectId) => {
    setActionError('');
    try {
      const res = await checkout.mutateAsync(projectId);
      if (res?.url) {
        window.location.assign(res.url);
      }
    } catch (err) {
      const msg = err.message || 'Could not start Stripe checkout.';
      setActionError(msg);
      toast.error(msg);
    }
  };

  const stats = data?.stats ?? {
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalEquityGiven: '0%',
    totalApplicants: 0,
  };
  const projects = data?.projects ?? [];
  const applications = data?.applications ?? [];

  const handleDecision = async (id, status) => {
    setActionError('');
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success(status === 'accepted' ? 'Applicant accepted. Project moved to in progress.' : 'Applicant declined.');
    } catch (err) {
      const msg = err.message || 'Could not update application status.';
      setActionError(msg);
      toast.error(msg);
    }
  };

  const handleDelete = async (id) => {
    setActionError('');
    try {
      await deleteProject.mutateAsync(id);
      toast.success('Project deleted.');
    } catch (err) {
      const msg = err.message || 'Could not delete project.';
      setActionError(msg);
      toast.error(msg);
    }
  };

  const handleApproveMilestone = async (milestoneId) => {
    setActionError('');
    try {
      const res = await updateMilestone.mutateAsync({ id: milestoneId, status: 'approved' });
      if (res?.projectCompleted) {
        toast.success('Final milestone approved. Project marked completed.');
      } else {
        toast.success('Milestone approved.');
      }
    } catch (err) {
      const msg = err.message || 'Could not approve milestone.';
      setActionError(msg);
      toast.error(msg);
    }
  };

  return (
    <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#131B2B] mb-1.5">Founder Dashboard</h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Manage your weekend projects and review incoming applications
          </p>
        </div>
        <Link
          to="/post-project"
          className="px-4 py-2.5 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm inline-flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Post New Project
        </Link>
      </div>

      {actionError && (
        <div role="alert" className="mb-6 p-3.5 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800">
          {actionError}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.totalProjects}</div>
          <div className="text-xs sm:text-sm text-slate-600">Total Projects</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#2F4A63] tabular-nums mb-1">{stats.activeProjects}</div>
          <div className="text-xs sm:text-sm text-slate-600">Active Projects</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.completedProjects}</div>
          <div className="text-xs sm:text-sm text-slate-600">Completed</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#2F4A63] tabular-nums mb-1">{stats.totalEquityGiven}</div>
          <div className="text-xs sm:text-sm text-slate-600">Equity Committed</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.totalApplicants}</div>
          <div className="text-xs sm:text-sm text-slate-600">Total Applicants</div>
        </div>
      </div>

      {isError && (
        <div role="alert" className="bg-white rounded-xl border border-red-200 p-8 text-center">
          <p className="text-sm text-red-800 mb-3">{error?.message || 'Failed to load dashboard.'}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium"
          >
            Retry
          </button>
        </div>
      )}

      {!isError && (
        <div className="bg-white rounded-xl border border-slate-200">
          <div className="border-b border-slate-200">
            <nav className="flex space-x-6 px-4 sm:px-6 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('projects')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === 'projects'
                    ? 'border-[#2F4A63] text-[#131B2B]'
                    : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                }`}
              >
                My Projects ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('applicants')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === 'applicants'
                    ? 'border-[#2F4A63] text-[#131B2B]'
                    : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                }`}
              >
                Applicants ({applications.length})
              </button>
            </nav>
          </div>

          <div className="p-4 sm:p-6">
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((n) => (
                  <div key={n} className="h-24 rounded-lg bg-slate-100" />
                ))}
              </div>
            ) : activeTab === 'projects' ? (
              projects.length === 0 ? (
                <div className="text-center py-12">
                  <h2 className="text-base font-semibold text-[#131B2B] mb-1">No projects posted yet</h2>
                  <p className="text-sm text-slate-600 mb-5">
                    Create your first bounded weekend scope to start receiving applications.
                  </p>
                  <Link
                    to="/post-project"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
                  >
                    <Plus className="w-4 h-4" />
                    Post a project
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="border border-slate-200 rounded-lg p-4 sm:p-5 hover:border-[#5B91A3] transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-[#131B2B]">{project.title}</h3>
                          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 mt-1">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {project.timeHours} ({project.timeframe})
                            </span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Users className="w-4 h-4" />
                              {project.applicantCount} {project.applicantCount === 1 ? 'applicant' : 'applicants'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold text-[#2F4A63] tabular-nums">
                            {formatEquity(project.equityPct)}
                          </span>
                          <span className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                            project.status === 'open'
                              ? 'bg-emerald-100 text-emerald-800'
                              : project.status === 'in_progress'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {project.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      {project.milestones && project.milestones.length > 0 && project.status !== 'open' && (
                        <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                          <div className="text-xs font-medium text-slate-600">Milestones</div>
                          {project.milestones.map((m) => (
                            <div
                              key={m.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm bg-[#F7FAFB] border border-slate-200 rounded-lg px-3 py-2"
                            >
                              <div>
                                <span className="font-medium text-[#131B2B]">{m.title}</span>
                                <span className="text-xs text-slate-600 ml-2">
                                  {m.timeline} · {m.equitySharePct}%
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                  m.status === 'approved'
                                    ? 'bg-green-100 text-green-800'
                                    : m.status === 'in_review'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-slate-200/70 text-slate-700'
                                }`}>
                                  {m.status.replace('_', ' ')}
                                </span>
                                {m.status === 'in_review' && (
                                  <button
                                    type="button"
                                    disabled={updateMilestone.isPending}
                                    onClick={() => handleApproveMilestone(m.id)}
                                    className="px-2.5 py-1 bg-emerald-600 text-white rounded text-xs font-medium hover:bg-emerald-700 disabled:opacity-50"
                                  >
                                    Approve
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3 pt-3 mt-3 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                            {project.category}
                          </span>
                          <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                            {project.stage}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {project.status === 'completed' && (
                            <button
                              type="button"
                              disabled={checkout.isPending}
                              onClick={() => handlePayCompletionFee(project.id)}
                              className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium text-sm inline-flex items-center gap-1.5 disabled:opacity-50"
                            >
                              <CreditCard className="w-4 h-4" />
                              Pay $29 fee
                            </button>
                          )}
                          <Link
                            to={`/projects/${project.id}/edit`}
                            className="px-3 py-1.5 border border-slate-300 text-[#131B2B] rounded-lg hover:bg-slate-50 font-medium text-sm inline-flex items-center gap-1.5"
                          >
                            <Pencil className="w-4 h-4" />
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(project.id)}
                            disabled={deleteProject.isPending}
                            aria-label={`Delete ${project.title}`}
                            className="p-2 text-slate-600 hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <Link
                            to={`/projects/${project.id}`}
                            className="px-3.5 py-1.5 bg-slate-100 text-[#131B2B] rounded-lg hover:bg-slate-200 font-medium text-sm inline-flex items-center gap-1.5"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : applications.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="text-base font-semibold text-[#131B2B] mb-1">No applications yet</h2>
                <p className="text-sm text-slate-600">
                  When weekend professionals apply to your open projects, they will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar
                          user={{ name: app.applicantName, avatarUrl: app.applicantAvatarUrl }}
                          size="md"
                        />
                        <div>
                          <div className="font-semibold text-[#131B2B] text-sm sm:text-base">
                            {app.applicantName}
                          </div>
                          <div className="text-xs text-slate-600">
                            Applied to{' '}
                            <Link to={`/projects/${app.projectId}`} className="font-medium text-[#2F4A63] hover:underline">
                              {app.projectTitle}
                            </Link>{' '}
                            · {formatEquity(app.projectEquityPct)}
                          </div>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize self-start sm:self-auto ${
                        app.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : app.status === 'accepted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 bg-[#F7FAFB] border border-slate-200 rounded-lg p-3 leading-relaxed">
                      {app.pitch}
                    </p>

                    {app.status === 'pending' && (
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          disabled={updateStatus.isPending}
                          onClick={() => handleDecision(app.id, 'rejected')}
                          className="px-3.5 py-1.5 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm font-medium inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                          Decline
                        </button>
                        <button
                          type="button"
                          disabled={updateStatus.isPending}
                          onClick={() => handleDecision(app.id, 'accepted')}
                          className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm font-medium inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                          Accept
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default FounderDashboard;
