import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MagnifyingGlass as Search,
  Clock,
  MapPin,
  Code,
  Palette,
  Briefcase,
  ShieldCheck as Shield,
  TrendUp as TrendingUp
} from '@phosphor-icons/react';
import { useAuth } from '../hooks/useAuth.jsx';
import { formatEquity, useProjects } from '../lib/projects.js';

const categoryIcons = {
  Frontend: Code,
  Backend: Shield,
  Design: Palette,
  Operations: Briefcase,
  Marketing: Briefcase,
  Analytics: TrendingUp,
  Mobile: Code,
};

function ProjectListing() {
  const { isAuthenticated, isInitializing } = useAuth();
  const [filters, setFilters] = useState({
    category: 'all',
    stage: 'all',
    equity: 'all',
    search: '',
    page: 1,
  });

  const { data, isLoading, isError, error, refetch } = useProjects({
    search: filters.search,
    category: filters.category,
    stage: filters.stage,
    equity: filters.equity,
    page: filters.page,
    limit: 10,
  });

  const projects = data?.projects ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const hasActiveFilters =
    filters.search || filters.category !== 'all' || filters.stage !== 'all' || filters.equity !== 'all';

  return (
    <div className={isAuthenticated ? '' : 'min-h-screen bg-[#F7FAFB]'}>
      {!isAuthenticated && (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#2F4A63] flex items-center justify-center text-white font-semibold text-sm">
                  S
                </div>
                <span className="text-lg sm:text-xl font-bold text-[#131B2B]">SideStake</span>
              </Link>
              <div className="flex items-center gap-2 sm:gap-4">
                {isInitializing ? null : (
                  <>
                    <Link
                      to="/login"
                      className="text-slate-700 hover:text-[#131B2B] font-medium text-sm sm:text-base"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/signup"
                      className="bg-[#2F4A63] text-white px-3 py-2 sm:px-4 rounded-lg hover:bg-[#131B2B] font-medium text-sm sm:text-base"
                    >
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>
      )}

      <div className={`w-full mx-auto px-4 sm:px-6 ${isAuthenticated ? 'max-w-6xl lg:px-10 py-6 sm:py-10' : 'max-w-7xl lg:px-8 py-6 sm:py-8'}`}>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#131B2B] mb-1.5">Weekend Stakes</h1>
          <p className="text-sm sm:text-base text-slate-600">
            Scoped projects you can complete in 6–16 hours for fixed equity stakes
          </p>
        </div>

        {/* Horizontal Sticky Filters Bar */}
        <div
          className={`sticky z-20 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-4 py-3 mb-6 bg-[#F7FAFB] lg:bg-white border-y lg:border border-slate-200 lg:rounded-xl ${
            isAuthenticated ? 'top-14 lg:top-4' : 'top-16'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <input
                id="project-search"
                type="text"
                placeholder="Search projects, company, or category..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:border-[#2F4A63] text-sm bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:flex md:items-center gap-2.5">
              <select
                aria-label="Filter by category"
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg focus:border-[#2F4A63] text-sm bg-white text-slate-800"
              >
                <option value="all">All Categories</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
                <option value="Operations">Operations</option>
                <option value="Analytics">Analytics</option>
                <option value="Mobile">Mobile</option>
              </select>

              <select
                aria-label="Filter by stage"
                value={filters.stage}
                onChange={(e) => updateFilter('stage', e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg focus:border-[#2F4A63] text-sm bg-white text-slate-800"
              >
                <option value="all">All Stages</option>
                <option value="Idea">Idea</option>
                <option value="MVP">MVP</option>
                <option value="Revenue">Revenue</option>
              </select>

              <select
                aria-label="Filter by equity range"
                value={filters.equity}
                onChange={(e) => updateFilter('equity', e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg focus:border-[#2F4A63] text-sm bg-white text-slate-800"
              >
                <option value="all">All Equity</option>
                <option value="low">0.05% - 0.15%</option>
                <option value="mid">0.16% - 0.25%</option>
                <option value="high">0.26%+</option>
              </select>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 text-xs text-slate-600 whitespace-nowrap md:pl-2">
              <span className="tabular-nums">{total} {total === 1 ? 'project' : 'projects'}</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters({ category: 'all', stage: 'all', equity: 'all', search: '', page: 1 })
                  }
                  className="font-semibold text-[#2F4A63] hover:text-[#131B2B]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-xl p-6 border border-slate-200 space-y-3">
                <div className="h-5 w-1/3 bg-slate-200 rounded" />
                <div className="h-4 w-1/4 bg-slate-100 rounded" />
                <div className="h-4 w-3/4 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div role="alert" className="bg-white border border-red-200 rounded-xl p-8 text-center">
            <h2 className="text-base font-semibold text-[#131B2B] mb-1">Could not load projects</h2>
            <p className="text-sm text-slate-600 mb-4">{error?.message || 'Please try again.'}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
            >
              Retry
            </button>
          </div>
        )}

        {/* Projects List */}
        {!isLoading && !isError && projects.length > 0 && (
          <div className="grid gap-4 sm:gap-5">
            {projects.map((project) => {
              const Icon = categoryIcons[project.category] || Code;
              return (
                <article
                  key={project.id}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-[#5B91A3] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 bg-[#F3F7F6] border border-slate-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#2F4A63]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-lg font-semibold text-[#131B2B] truncate">
                          {project.title}
                        </h2>
                        <p className="text-sm text-slate-600">{project.company}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {project.timeHours} ({project.timeframe})
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            Remote
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:text-right flex sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 flex-shrink-0">
                      <div className="text-lg font-bold text-[#2F4A63] tabular-nums">
                        {formatEquity(project.equityPct)}
                      </div>
                      <div className="text-xs text-slate-600 tabular-nums">
                        {project.applicantCount} {project.applicantCount === 1 ? 'applicant' : 'applicants'}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="bg-[#CFEAE0]/70 text-[#131B2B] px-2.5 py-1 rounded-md font-medium">
                        {project.stage}
                      </span>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {project.category}
                      </span>
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm text-center"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && projects.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl text-center py-12 px-6">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-5 h-5 text-slate-600" />
            </div>
            <h2 className="text-lg font-semibold text-[#131B2B] mb-1">
              {hasActiveFilters ? 'No projects match your filters' : 'No projects posted yet'}
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              {hasActiveFilters
                ? 'Try adjusting your search or resetting your filters.'
                : 'Be the first founder to post a scoped weekend project.'}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={() =>
                  setFilters({ category: 'all', stage: 'all', equity: 'all', search: '', page: 1 })
                }
                className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
              >
                Reset filters
              </button>
            ) : (
              <Link
                to="/post-project"
                className="inline-block px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium hover:bg-[#131B2B]"
              >
                Post a project
              </Link>
            )}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && !isError && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4 text-sm">
            <span className="text-slate-600 tabular-nums">
              Page {filters.page} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={filters.page <= 1}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                className="px-3 py-1.5 font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={filters.page >= totalPages}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                className="px-3 py-1.5 font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectListing;
