import { useState } from 'react'
import {
  MagnifyingGlass as Search,
  MapPin,
  Clock,
  CaretLeft as ChevronLeft,
  CaretRight as ChevronRight,
  Globe
} from '@phosphor-icons/react'
import { useProfessionals } from '../lib/marketplace.js'
import UserAvatar from '../components/ui/UserAvatar'

const AVAILABILITY_LABELS = {
  weekends: 'Weekends only',
  evenings: 'Evenings',
  flexible: 'Flexible'
}

function ProfessionalListing() {
  const [search, setSearch] = useState('')
  const [skill, setSkill] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, error, refetch } = useProfessionals({
    search: search.trim() || undefined,
    skill: skill !== 'all' ? skill : undefined,
    availability: availability !== 'all' ? availability : undefined,
    page,
    limit: 6
  })

  const professionals = data?.professionals ?? []
  const pagination = data?.pagination ?? { page: 1, total: 0, totalPages: 1 }

  const handleFilterChange = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  return (
    <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#131B2B] mb-2">Browse Weekend Professionals</h1>
        <p className="text-slate-600">
          Connect with builders, designers, and marketers open to bounded equity projects
        </p>
      </div>

      {/* Horizontal Sticky Filter Bar */}
      <div className="sticky top-0 z-10 bg-[#F7FAFB]/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3 sm:p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              aria-label="Search professionals"
              placeholder="Search by name, skill, or bio..."
              value={search}
              onChange={(e) => handleFilterChange(setSearch)(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
            />
          </div>

          <select
            aria-label="Filter by skill"
            value={skill}
            onChange={(e) => handleFilterChange(setSkill)(e.target.value)}
            className="px-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
          >
            <option value="all">All skills</option>
            <option value="React">React</option>
            <option value="TypeScript">TypeScript</option>
            <option value="Node">Node.js</option>
            <option value="Design">Design</option>
            <option value="Figma">Figma</option>
            <option value="Marketing">Marketing</option>
          </select>

          <select
            aria-label="Filter by availability"
            value={availability}
            onChange={(e) => handleFilterChange(setAvailability)(e.target.value)}
            className="px-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
          >
            <option value="all">Any availability</option>
            <option value="weekends">Weekends only</option>
            <option value="evenings">Evenings</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600">
          <span className="tabular-nums">
            {pagination.total} {pagination.total === 1 ? 'professional' : 'professionals'} found
          </span>
          {(search || skill !== 'all' || availability !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSkill('all')
                setAvailability('all')
                setPage(1)
              }}
              className="text-[#2F4A63] hover:underline font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {isError && (
        <div role="alert" className="bg-white rounded-xl border border-red-200 p-8 text-center">
          <p className="text-sm text-red-800 mb-3">{error?.message || 'Failed to load professionals.'}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#2F4A63] text-white rounded-lg text-sm font-medium"
          >
            Retry
          </button>
        </div>
      )}

      {!isError && isLoading && (
        <div className="grid gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-xl p-6 border border-slate-200 h-36" />
          ))}
        </div>
      )}

      {!isError && !isLoading && professionals.length > 0 && (
        <>
          <div className="grid gap-4">
            {professionals.map((pro) => (
              <div
                key={pro.id}
                className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-[#5B91A3] transition-colors"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <UserAvatar
                    user={{ name: pro.name, avatarUrl: pro.avatarUrl }}
                    size="md"
                    className="w-14 h-14 text-lg shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                      <div>
                        <h2 className="text-lg font-semibold text-[#131B2B]">{pro.name}</h2>
                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 mt-1">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {pro.location || 'Remote'}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {AVAILABILITY_LABELS[pro.availability] || 'Weekends only'}
                          </span>
                          {pro.website && (
                            <a
                              href={pro.website}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#2F4A63] hover:underline"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              Website
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <div className="text-sm font-semibold text-[#131B2B] tabular-nums">
                          {pro.completedProjects} completed
                        </div>
                        {pro.hourlyRate ? (
                          <div className="text-xs text-slate-600 tabular-nums">${pro.hourlyRate}/hr ref.</div>
                        ) : null}
                      </div>
                    </div>

                    {pro.bio ? (
                      <p className="text-sm text-slate-700 mb-3 leading-relaxed">{pro.bio}</p>
                    ) : (
                      <p className="text-sm text-slate-500 mb-3">No bio added yet.</p>
                    )}

                    {pro.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {pro.skills.slice(0, 6).map((s) => (
                          <span
                            key={s}
                            className="text-xs bg-[#CFEAE0]/50 text-[#131B2B] px-2.5 py-1 rounded-md"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-8">
              <button
                type="button"
                aria-label="Previous page"
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={pagination.page <= 1}
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm text-slate-600 tabular-nums">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                aria-label="Next page"
                onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
                disabled={pagination.page >= pagination.totalPages}
                className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}

      {!isError && !isLoading && professionals.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 text-center py-12 px-4">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Search className="w-5 h-5 text-slate-500" />
          </div>
          <h2 className="text-base font-semibold text-[#131B2B] mb-1">No professionals found</h2>
          <p className="text-sm text-slate-600">Try adjusting your search or filters.</p>
        </div>
      )}
    </main>
  )
}

export default ProfessionalListing
