import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, Briefcase } from '@phosphor-icons/react';
import { useProfessionalDashboard, useUpdateMilestoneStatus } from '../lib/marketplace.js';
import { formatEquity } from '../lib/projects.js';
import { useToast } from '../components/ui/ToastProvider.jsx';

function ProfessionalDashboard() {
  const [activeTab, setActiveTab] = useState('available');
  const [actionError, setActionError] = useState('');
  const toast = useToast();
  const { data, isLoading, isError, error, refetch } = useProfessionalDashboard();
  const updateMilestone = useUpdateMilestoneStatus();

  const handleSubmitMilestone = async (milestoneId) => {
    setActionError('');
    try {
      await updateMilestone.mutateAsync({ id: milestoneId, status: 'in_review' });
      toast.success('Milestone submitted for review.');
    } catch (err) {
      const msg = err.message || 'Could not submit milestone.';
      setActionError(msg);
      toast.error(msg);
    }
  };

  const stats = data?.stats ?? {
    totalEarned: '0%',
    activeEquity: '0%',
    activeProjects: 0,
    completedProjects: 0,
    pendingApplications: 0,
  };
  const availableProjects = data?.availableProjects ?? [];
  const applications = data?.applications ?? [];

  return (
    <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#131B2B] mb-1.5">Weekend Professional Dashboard</h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Find open weekend projects and track your applications and equity stakes
          </p>
        </div>
        <Link
          to="/projects"
          className="px-4 py-2.5 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm self-start sm:self-auto"
        >
          Browse all projects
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
          <div className="text-2xl font-bold text-[#2F4A63] tabular-nums mb-1">{stats.totalEarned}</div>
          <div className="text-xs sm:text-sm text-slate-600">Equity Earned</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.activeEquity}</div>
          <div className="text-xs sm:text-sm text-slate-600">In-Progress Equity</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.activeProjects}</div>
          <div className="text-xs sm:text-sm text-slate-600">Active Projects</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#2F4A63] tabular-nums mb-1">{stats.completedProjects}</div>
          <div className="text-xs sm:text-sm text-slate-600">Completed</div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
          <div className="text-2xl font-bold text-[#131B2B] tabular-nums mb-1">{stats.pendingApplications}</div>
          <div className="text-xs sm:text-sm text-slate-600">Pending Apps</div>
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
                onClick={() => setActiveTab('available')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === 'available'
                    ? 'border-[#2F4A63] text-[#131B2B]'
                    : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                }`}
              >
                Available Projects ({availableProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('applications')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === 'applications'
                    ? 'border-[#2F4A63] text-[#131B2B]'
                    : 'border-transparent text-slate-600 hover:text-[#131B2B]'
                }`}
              >
                My Applications &amp; Stakes ({applications.length})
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
            ) : activeTab === 'available' ? (
              availableProjects.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Briefcase className="w-5 h-5 text-slate-600" />
                  </div>
                  <h2 className="text-base font-semibold text-[#131B2B] mb-1">No new open projects</h2>
                  <p className="text-sm text-slate-600">
                    Check back soon or review your submitted applications.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {availableProjects.map((project) => (
                    <div
                      key={project.id}
                      className="border border-slate-200 rounded-lg p-4 sm:p-5 hover:border-[#5B91A3] transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-[#131B2B]">{project.title}</h3>
                          <p className="text-sm text-slate-600">{project.company}</p>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mt-1.5">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {project.timeHours} ({project.timeframe})
                            </span>
                            <span>{project.category}</span>
                            <span>{project.stage}</span>
                          </div>
                        </div>
                        <div className="sm:text-right">
                          <div className="text-xl font-bold text-[#2F4A63] tabular-nums">
                            {formatEquity(project.equityPct)}
                          </div>
                          <div className="text-xs text-slate-600">fixed equity</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                        <Link
                          to={`/projects/${project.id}`}
                          className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm inline-flex items-center gap-1.5"
                        >
                          <Eye className="w-4 h-4" />
                          View &amp; Apply
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : applications.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Briefcase className="w-5 h-5 text-slate-600" />
                </div>
                <h2 className="text-base font-semibold text-[#131B2B] mb-1">No applications yet</h2>
                <p className="text-sm text-slate-600 mb-5">
                  Browse open weekend projects and send your first pitch.
                </p>
                <Link
                  to="/projects"
                  className="inline-block px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
                >
                  Browse projects
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-[#131B2B]">{app.projectTitle}</h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {app.company} · {app.category} · {app.timeHours}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-[#2F4A63] tabular-nums">
                          {formatEquity(app.equityPct)}
                        </span>
                        <span className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                          app.status === 'accepted'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 bg-[#F7FAFB] border border-slate-200 rounded-lg p-3">
                      {app.pitch}
                    </p>

                    {app.status === 'accepted' && app.milestones && app.milestones.length > 0 && (
                      <div className="pt-2 space-y-2">
                        <div className="text-xs font-medium text-slate-600">Milestones</div>
                        {app.milestones.map((m) => (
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
                              {m.status === 'todo' && (
                                <button
                                  type="button"
                                  disabled={updateMilestone.isPending}
                                  onClick={() => handleSubmitMilestone(m.id)}
                                  className="px-2.5 py-1 bg-[#2F4A63] text-white rounded text-xs font-medium hover:bg-[#131B2B] disabled:opacity-50"
                                >
                                  Submit for review
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-end">
                      <Link
                        to={`/projects/${app.projectId}`}
                        className="px-3.5 py-1.5 bg-slate-100 text-[#131B2B] rounded-lg hover:bg-slate-200 font-medium text-sm inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-4 h-4" />
                        View Project
                      </Link>
                    </div>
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

export default ProfessionalDashboard;
