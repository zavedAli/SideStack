import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Clock, Users, FileText, CalendarBlank as Calendar, Plus, Trash as Trash2 } from '@phosphor-icons/react'
import { useCreateProject, useProject, useUpdateProject } from '../lib/projects.js'
import { useToast } from '../components/ui/ToastProvider.jsx'

const DEFAULT_MILESTONES = [
  { title: 'Core setup & initial structure', timeline: 'Milestone 1', equitySharePct: '40' },
  { title: 'Primary deliverables build', timeline: 'Milestone 2', equitySharePct: '40' },
  { title: 'Polish, review & handoff', timeline: 'Final milestone', equitySharePct: '20' }
]

function PostProject() {
  const { id } = useParams()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()
  const toast = useToast()

  const { data: existingData, isLoading: isLoadingProject, isError: isLoadError, error: loadError } = useProject(id)
  const createProject = useCreateProject()
  const updateProject = useUpdateProject(id)

  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [projectStatus, setProjectStatus] = useState('open')
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    category: '',
    stage: 'MVP',
    description: '',
    equityPct: '0.2',
    timeframe: '2 weekends',
    timeHours: '10-14 hours',
    deliverables: [''],
    requirements: [''],
    deadline: '',
    milestones: DEFAULT_MILESTONES
  })

  useEffect(() => {
    if (!isEditMode || !existingData?.project) return
    const p = existingData.project
    setProjectStatus(p.status || 'open')
    setFormData({
      title: p.title || '',
      company: p.company || '',
      category: p.category || '',
      stage: p.stage || 'MVP',
      description: p.description || '',
      equityPct: p.equityPct !== undefined ? String(parseFloat(Number(p.equityPct).toFixed(3))) : '0.2',
      timeframe: p.timeframe || '2 weekends',
      timeHours: p.timeHours || '10-14 hours',
      requirements: Array.isArray(p.requirements) && p.requirements.length > 0 ? p.requirements : [''],
      deliverables: Array.isArray(p.deliverables) && p.deliverables.length > 0 ? p.deliverables : [''],
      deadline: p.deadline || '',
      milestones:
        Array.isArray(p.milestones) && p.milestones.length > 0
          ? p.milestones.map((m) => ({
              title: m.title || '',
              timeline: m.timeline || '',
              equitySharePct: String(parseFloat(Number(m.equitySharePct).toFixed(2)))
            }))
          : DEFAULT_MILESTONES
    })
  }, [isEditMode, existingData])

  const milestonesLocked = isEditMode && projectStatus !== 'open'
  const milestoneTotal = formData.milestones.reduce(
    (sum, m) => sum + (Number.isFinite(Number(m.equitySharePct)) ? Number(m.equitySharePct) : 0),
    0
  )
  const roundedTotal = Math.round(milestoneTotal * 100) / 100
  const milestonesBalanced = Math.abs(roundedTotal - 100) < 0.01

  const clearErrorField = (field) => {
    if (error) setError('')
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    clearErrorField(name)
  }

  const handleArrayChange = (field, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item))
    }))
    clearErrorField(field)
  }

  const addArrayItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], '']
    }))
  }

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }))
  }

  const handleMilestoneChange = (index, key, value) => {
    setFormData((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m, i) => (i === index ? { ...m, [key]: value } : m))
    }))
    clearErrorField('milestones')
  }

  const addMilestone = () => {
    setFormData((prev) => ({
      ...prev,
      milestones: [
        ...prev.milestones,
        { title: '', timeline: `Milestone ${prev.milestones.length + 1}`, equitySharePct: '0' }
      ]
    }))
    clearErrorField('milestones')
  }

  const removeMilestone = (index) => {
    setFormData((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index)
    }))
    clearErrorField('milestones')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setFieldErrors({})

    const equityNum = Number(formData.equityPct)
    if (!Number.isFinite(equityNum) || equityNum < 0.05 || equityNum > 10) {
      setFieldErrors({ equityPct: ['Enter an equity percentage between 0.05 and 10.'] })
      setError('Enter an equity percentage between 0.05 and 10 (for example, 0.2).')
      return
    }

    if (formData.description.trim().length < 20) {
      setFieldErrors({ description: ['Description must be at least 20 characters'] })
      setError('Description must be at least 20 characters')
      return
    }

    if (!milestonesLocked) {
      const hasBlankMilestone = formData.milestones.some(
        (m) => m.title.trim().length < 2 || !m.timeline.trim()
      )
      if (hasBlankMilestone) {
        setFieldErrors({ milestones: ['Each milestone needs a title (min 2 characters) and timeline.'] })
        setError('Each milestone needs a title (min 2 characters) and timeline.')
        return
      }
      if (!milestonesBalanced) {
        setFieldErrors({ milestones: [`Milestone equity shares must add up to 100% (currently ${roundedTotal}%).`] })
        setError(`Milestone equity shares must add up to 100% (currently ${roundedTotal}%).`)
        return
      }
    }

    const payload = {
      title: formData.title.trim(),
      company: formData.company.trim(),
      category: formData.category,
      stage: formData.stage,
      description: formData.description.trim(),
      equityPct: equityNum,
      timeframe: formData.timeframe,
      timeHours: formData.timeHours.trim(),
      requirements: formData.requirements.map((r) => r.trim()).filter(Boolean),
      deliverables: formData.deliverables.map((d) => d.trim()).filter(Boolean),
      deadline: formData.deadline,
      ...(!milestonesLocked
        ? {
            milestones: formData.milestones.map((m) => ({
              title: m.title.trim(),
              timeline: m.timeline.trim(),
              equitySharePct: Number(m.equitySharePct)
            }))
          }
        : {})
    }

    try {
      const mutation = isEditMode ? updateProject : createProject
      const result = await mutation.mutateAsync(payload)
      toast.success(isEditMode ? 'Project updated.' : 'Project published.')
      navigate(`/projects/${result.project.id}`)
    } catch (err) {
      if (err.details && typeof err.details === 'object') {
        setFieldErrors(err.details)
      }
      const msg = err.message || 'Could not save project. Please check your inputs.'
      setError(msg)
      toast.error(msg)
    }
  }

  const isSaving = createProject.isPending || updateProject.isPending

  if (isEditMode && isLoadingProject) {
    return (
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="h-10 w-64 bg-slate-200 rounded mb-6" />
        <div className="h-72 bg-white border border-slate-200 rounded-xl" />
      </main>
    )
  }

  if (isEditMode && isLoadError) {
    return (
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div role="alert" className="bg-white border border-red-200 rounded-xl p-6 text-sm text-red-800">
          {loadError?.message || 'Could not load project for editing.'}
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#131B2B] mb-2">
          {isEditMode ? 'Edit Weekend Project' : 'Post a Weekend Project'}
        </h1>
        <p className="text-slate-600">
          {isEditMode
            ? 'Update your project scope, equity details, or milestones.'
            : 'Create a scoped project for weekend professionals to earn equity. $0 to list — $29 flat fee only on completion.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {error && (
          <div role="alert" className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Basic Information */}
        <div className="bg-white rounded-xl p-5 sm:p-8 border border-slate-200">
          <h2 className="text-xl font-semibold text-[#131B2B] mb-6">Basic Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="sm:col-span-2">
              <label htmlFor="post-title" className="block text-sm font-medium text-slate-800 mb-1.5">
                Project Title
              </label>
              <input
                id="post-title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Simple Analytics Dashboard"
                className={`w-full px-4 py-2.5 border rounded-lg focus:border-[#2F4A63] text-sm ${
                  fieldErrors.title ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
              {fieldErrors.title && (
                <p className="text-xs text-red-700 mt-1">{fieldErrors.title[0]}</p>
              )}
            </div>

            <div>
              <label htmlFor="post-company" className="block text-sm font-medium text-slate-800 mb-1.5">
                Company / Product Name
              </label>
              <input
                id="post-company"
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="e.g., DataFlow"
                className={`w-full px-4 py-2.5 border rounded-lg focus:border-[#2F4A63] text-sm ${
                  fieldErrors.company ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
              {fieldErrors.company && (
                <p className="text-xs text-red-700 mt-1">{fieldErrors.company[0]}</p>
              )}
            </div>

            <div>
              <label htmlFor="post-stage" className="block text-sm font-medium text-slate-800 mb-1.5">
                Startup Stage
              </label>
              <select
                id="post-stage"
                name="stage"
                value={formData.stage}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm bg-white"
                required
              >
                <option value="Idea">Idea</option>
                <option value="MVP">MVP</option>
                <option value="Revenue">Revenue</option>
              </select>
            </div>

            <div>
              <label htmlFor="post-category" className="block text-sm font-medium text-slate-800 mb-1.5">
                Category
              </label>
              <select
                id="post-category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 border rounded-lg focus:border-[#2F4A63] text-sm bg-white ${
                  fieldErrors.category ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              >
                <option value="">Select category</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
                <option value="Operations">Operations</option>
                <option value="Analytics">Analytics</option>
                <option value="Mobile">Mobile</option>
              </select>
              {fieldErrors.category && (
                <p className="text-xs text-red-700 mt-1">{fieldErrors.category[0]}</p>
              )}
            </div>

            <div>
              <label htmlFor="post-equity" className="block text-sm font-medium text-slate-800 mb-1.5">
                Equity Offered (%)
              </label>
              <input
                id="post-equity"
                type="number"
                step="0.01"
                min="0.05"
                max="10"
                name="equityPct"
                value={formData.equityPct}
                onChange={handleInputChange}
                placeholder="0.2"
                className={`w-full px-4 py-2.5 border rounded-lg focus:border-[#2F4A63] text-sm tabular-nums ${
                  fieldErrors.equityPct ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
              {fieldErrors.equityPct ? (
                <p className="text-xs text-red-700 mt-1">{fieldErrors.equityPct[0]}</p>
              ) : (
                <p className="text-xs text-slate-600 mt-1">Typical weekend range: 0.1% to 0.5%</p>
              )}
            </div>

            <div>
              <label htmlFor="post-timeframe" className="block text-sm font-medium text-slate-800 mb-1.5">
                Time Commitment
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
                <select
                  id="post-timeframe"
                  name="timeframe"
                  value={formData.timeframe}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm bg-white"
                  required
                >
                  <option value="1 weekend">~1 weekend</option>
                  <option value="2 weekends">~2 weekends</option>
                  <option value="3 weekends">~3 weekends</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="post-hours" className="block text-sm font-medium text-slate-800 mb-1.5">
                Estimated Hours
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
                <input
                  id="post-hours"
                  type="text"
                  name="timeHours"
                  value={formData.timeHours}
                  onChange={handleInputChange}
                  placeholder="8-12 hours"
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="post-description" className="block text-sm font-medium text-slate-800">
                Project Description
              </label>
              <span className="text-xs text-slate-600 tabular-nums">
                {formData.description.trim().length}/20 min chars
              </span>
            </div>
            <textarea
              id="post-description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              placeholder="Describe what needs to be built and how success is measured. Minimum 20 characters."
              className={`w-full px-4 py-2.5 border rounded-lg focus:border-[#2F4A63] text-sm ${
                fieldErrors.description ? 'border-red-500' : 'border-slate-300'
              }`}
              required
            />
            {fieldErrors.description && (
              <p className="text-xs text-red-700 mt-1">{fieldErrors.description[0]}</p>
            )}
          </div>
        </div>

        {/* Milestones */}
        <div className="bg-white rounded-xl p-5 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-[#131B2B]">Milestones</h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {milestonesLocked
                  ? 'Milestones are locked because this project is already in progress or completed.'
                  : 'Split the equity payout across clear milestones. Shares must total 100%.'}
              </p>
            </div>
            {!milestonesLocked && (
              <span
                className={`text-xs font-semibold tabular-nums px-2.5 py-1 rounded-md self-start sm:self-auto ${
                  milestonesBalanced
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                Total: {roundedTotal}% / 100%
              </span>
            )}
          </div>

          <div className="space-y-3">
            {formData.milestones.map((m, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start p-3 rounded-lg bg-[#F7FAFB] border border-slate-200"
              >
                <div className="sm:col-span-5">
                  <label className="block text-xs text-slate-600 mb-1">Milestone title</label>
                  <input
                    type="text"
                    disabled={milestonesLocked}
                    value={m.title}
                    onChange={(e) => handleMilestoneChange(index, 'title', e.target.value)}
                    placeholder="e.g., Wireframes & layout"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white disabled:bg-slate-100 disabled:text-slate-600"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-xs text-slate-600 mb-1">Timeline</label>
                  <input
                    type="text"
                    disabled={milestonesLocked}
                    value={m.timeline}
                    onChange={(e) => handleMilestoneChange(index, 'timeline', e.target.value)}
                    placeholder="e.g., Weekend 1"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white disabled:bg-slate-100 disabled:text-slate-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-600 mb-1">Share (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="1"
                    disabled={milestonesLocked}
                    value={m.equitySharePct}
                    onChange={(e) => handleMilestoneChange(index, 'equitySharePct', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums bg-white disabled:bg-slate-100 disabled:text-slate-600"
                  />
                </div>
                <div className="sm:col-span-1 flex sm:justify-end sm:pt-6">
                  {!milestonesLocked && formData.milestones.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove milestone ${index + 1}`}
                      onClick={() => removeMilestone(index)}
                      className="p-2 text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {fieldErrors.milestones && (
            <p className="text-xs text-red-700 mt-2">{fieldErrors.milestones[0]}</p>
          )}

          {!milestonesLocked && formData.milestones.length < 10 && (
            <button
              type="button"
              onClick={addMilestone}
              className="mt-3 text-[#2F4A63] hover:text-[#131B2B] text-sm font-medium inline-flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add milestone
            </button>
          )}
        </div>

        {/* Requirements */}
        <div className="bg-white rounded-xl p-5 sm:p-8 border border-slate-200">
          <h2 className="text-xl font-semibold text-[#131B2B] mb-2">
            Requirements <span className="text-sm font-normal text-slate-600">(optional)</span>
          </h2>
          <p className="text-xs text-slate-600 mb-4">List the skills or experience needed for this scope.</p>
          {formData.requirements.map((req, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={req}
                onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                placeholder="e.g., 2+ years React experience"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm"
              />
              {formData.requirements.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('requirements', index)}
                  className="px-3 py-2 text-red-700 hover:bg-red-50 rounded-lg text-sm font-medium"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('requirements')}
            className="text-[#2F4A63] hover:text-[#131B2B] text-sm font-medium mt-1"
          >
            + Add requirement
          </button>
        </div>

        {/* Deliverables */}
        <div className="bg-white rounded-xl p-5 sm:p-8 border border-slate-200">
          <h2 className="text-xl font-semibold text-[#131B2B] mb-2">
            Deliverables <span className="text-sm font-normal text-slate-600">(optional)</span>
          </h2>
          <p className="text-xs text-slate-600 mb-4">Define concrete outputs expected at handoff.</p>
          {formData.deliverables.map((deliverable, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={deliverable}
                onChange={(e) => handleArrayChange('deliverables', index, e.target.value)}
                placeholder="e.g., Responsive dashboard with 3 chart types"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm"
              />
              {formData.deliverables.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('deliverables', index)}
                  className="px-3 py-2 text-red-700 hover:bg-red-50 rounded-lg text-sm font-medium"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('deliverables')}
            className="text-[#2F4A63] hover:text-[#131B2B] text-sm font-medium mt-1"
          >
            + Add deliverable
          </button>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-xl p-5 sm:p-8 border border-slate-200">
          <h2 className="text-xl font-semibold text-[#131B2B] mb-4">Timeline</h2>
          <div>
            <label htmlFor="post-deadline" className="block text-sm font-medium text-slate-800 mb-1.5">
              Application Deadline <span className="text-slate-600 font-normal">(optional)</span>
            </label>
            <div className="relative max-w-xs">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
              <input
                id="post-deadline"
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg focus:border-[#2F4A63] text-sm"
              />
            </div>
            <p className="text-xs text-slate-600 mt-1">Format: YYYY-MM-DD</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
          <Link
            to="/dashboard/founder"
            className="px-5 py-2.5 border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 font-medium text-sm text-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-semibold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FileText className="w-4 h-4" />
            {isSaving
              ? isEditMode
                ? 'Saving changes...'
                : 'Publishing project...'
              : isEditMode
              ? 'Save changes'
              : 'Publish project'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default PostProject
