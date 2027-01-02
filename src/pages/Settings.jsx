import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Check,
  CreditCard,
  FloppyDisk as Save,
  Eye,
  EyeSlash as EyeOff,
  Trash as Trash2,
  Warning as AlertTriangle,
  PencilSimple as Pencil,
  UploadSimple as Upload
} from '@phosphor-icons/react'
import { useAuth } from '../hooks/useAuth.jsx'
import {
  useChangePassword,
  useDeleteAccount,
  useMyProfile,
  useUpdateProfile
} from '../lib/marketplace.js'
import { usePayments } from '../lib/payments.js'
import UserAvatar from '../components/ui/UserAvatar'
import { useToast } from '../components/ui/ToastProvider.jsx'

const MAX_AVATAR_BYTES = 1024 * 1024 // 1 MB
const ALLOWED_AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function splitName(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' ')
  }
}

function Settings() {
  const { user, setUser } = useAuth()
  const toast = useToast()
  const [searchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'profile'
  const validTabs = ['profile', 'notifications', 'security', 'billing']
  const currentTab = validTabs.includes(activeTab) ? activeTab : 'profile'
  const userType = user?.role || 'professional'

  const { data: profileData, isLoading: isProfileLoading } = useMyProfile()
  const { data: paymentsData, isLoading: isPaymentsLoading } = usePayments(currentTab === 'billing')
  const updateProfile = useUpdateProfile()
  const changePassword = useChangePassword()
  const deleteAccount = useDeleteAccount()

  const hasPassword = profileData?.hasPassword ?? true
  const fileInputRef = useRef(null)

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [skillInput, setSkillInput] = useState('')
  const [profileFeedback, setProfileFeedback] = useState({ type: '', message: '' })
  const [passwordFeedback, setPasswordFeedback] = useState({ type: '', message: '' })
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const initialName = splitName(user?.name)
  const [formData, setFormData] = useState({
    firstName: initialName.firstName,
    lastName: initialName.lastName,
    email: user?.email || '',
    avatarUrl: user?.avatarUrl || null,
    bio: '',
    location: '',
    website: '',
    skills: [],
    hourlyRate: '',
    availability: 'weekends',
    companyName: '',
    companySize: '2-5',
    industry: 'SaaS',
    emailNotifications: true,
    projectUpdates: true,
    weeklyDigest: false,
    marketingEmails: false,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const syncFormFromProfile = (data) => {
    if (!data) return
    const { firstName, lastName } = splitName(data.user?.name || user?.name)
    const p = data.profile || {}
    setFormData((prev) => ({
      ...prev,
      firstName,
      lastName,
      email: data.user?.email || user?.email || '',
      avatarUrl: p.avatarUrl ?? data.user?.avatarUrl ?? null,
      bio: p.bio || '',
      location: p.location || '',
      website: p.website || '',
      skills: Array.isArray(p.skills) ? p.skills : [],
      hourlyRate: p.hourlyRate !== null && p.hourlyRate !== undefined ? String(p.hourlyRate) : '',
      availability: p.availability || 'weekends',
      companyName: p.companyName || '',
      companySize: p.companySize || '2-5',
      industry: p.industry || 'SaaS'
    }))
  }

  useEffect(() => {
    syncFormFromProfile(profileData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileData])

  useEffect(() => {
    const paymentStatus = searchParams.get('payment')
    if (paymentStatus === 'success') {
      toast.success('Payment completed. Your receipt will appear below.')
    } else if (paymentStatus === 'cancelled') {
      toast.warning('Checkout cancelled. No charge was made.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAvatarFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setProfileFeedback({ type: '', message: '' })

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      const msg = 'Please choose a JPG, PNG, or WebP image.'
      setProfileFeedback({ type: 'error', message: msg })
      toast.warning(msg)
      e.target.value = ''
      return
    }

    if (file.size > MAX_AVATAR_BYTES) {
      const msg = 'Image must be 1 MB or smaller.'
      setProfileFeedback({ type: 'error', message: msg })
      toast.warning(msg)
      e.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({ ...prev, avatarUrl: reader.result }))
      }
    }
    reader.onerror = () => {
      setProfileFeedback({ type: 'error', message: 'Could not read image file.' })
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleSkillAdd = (raw) => {
    const skill = raw.trim()
    if (skill && !formData.skills.includes(skill)) {
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, skill] }))
    }
    setSkillInput('')
  }

  const handleSkillRemove = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove)
    }))
  }

  const handleCancelEdit = () => {
    syncFormFromProfile(profileData)
    setSkillInput('')
    setProfileFeedback({ type: '', message: '' })
    setIsEditingProfile(false)
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!isEditingProfile) return
    setProfileFeedback({ type: '', message: '' })

    const fullName = `${formData.firstName} ${formData.lastName}`.trim()
    if (fullName.length < 2) {
      setProfileFeedback({ type: 'error', message: 'Please enter your name (at least 2 characters).' })
      return
    }

    const payload = {
      name: fullName,
      bio: formData.bio,
      location: formData.location,
      website: formData.website,
      avatarUrl: formData.avatarUrl || null,
      ...(userType === 'professional'
        ? {
            skills: formData.skills,
            hourlyRate: formData.hourlyRate === '' ? null : Number(formData.hourlyRate),
            availability: formData.availability
          }
        : {
            companyName: formData.companyName,
            companySize: formData.companySize,
            industry: formData.industry
          })
    }

    try {
      const res = await updateProfile.mutateAsync(payload)
      if (res?.user && setUser) setUser(res.user)
      setIsEditingProfile(false)
      setProfileFeedback({ type: 'success', message: 'Profile saved.' })
      toast.success('Profile updated.')
    } catch (err) {
      const msg = err.message || 'Could not save profile.'
      setProfileFeedback({ type: 'error', message: msg })
      toast.error(msg)
    }
  }

  const passwordRules = [
    { label: 'At least 8 characters', met: formData.newPassword.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(formData.newPassword) },
    { label: 'One number', met: /[0-9]/.test(formData.newPassword) }
  ]
  const allRulesMet = passwordRules.every((r) => r.met)

  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    setPasswordFeedback({ type: '', message: '' })

    if (!allRulesMet) {
      setPasswordFeedback({ type: 'error', message: 'Please meet all password requirements.' })
      return
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setPasswordFeedback({ type: 'error', message: 'New passwords do not match.' })
      return
    }
    if (hasPassword && !formData.currentPassword) {
      setPasswordFeedback({ type: 'error', message: 'Please enter your current password.' })
      return
    }

    try {
      await changePassword.mutateAsync({
        currentPassword: formData.currentPassword || undefined,
        newPassword: formData.newPassword
      })
      setFormData((prev) => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))
      const msg = hasPassword ? 'Password updated.' : 'Password set successfully.'
      setPasswordFeedback({ type: 'success', message: msg })
      toast.success(msg)
    } catch (err) {
      const msg = err.message || 'Could not update password.'
      setPasswordFeedback({ type: 'error', message: msg })
      toast.error(msg)
    }
  }

  const handleDeleteAccount = async () => {
    setDeleteError('')
    try {
      await deleteAccount.mutateAsync()
      window.location.assign('/')
    } catch (err) {
      const msg = err.message || 'Could not delete account.'
      setDeleteError(msg)
      toast.error(msg)
    }
  }

  const previewUser = {
    name: `${formData.firstName} ${formData.lastName}`.trim() || user?.name,
    avatarUrl: formData.avatarUrl
  }

  const inputBaseClass =
    'w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3] disabled:bg-slate-50 disabled:text-slate-600 disabled:cursor-not-allowed'

  return (
    <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#131B2B] mb-2">Settings</h1>
        <p className="text-slate-600">Manage your account preferences and settings</p>
      </div>

      <div>
        {currentTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h2 className="text-2xl font-bold text-[#131B2B]">Profile Information</h2>
              {!isProfileLoading && !isEditingProfile && (
                <button
                  type="button"
                  onClick={() => {
                    setProfileFeedback({ type: '', message: '' })
                    setIsEditingProfile(true)
                  }}
                  className="px-4 py-2 border border-slate-300 text-[#131B2B] rounded-lg hover:bg-slate-50 font-medium text-sm inline-flex items-center gap-2 self-start sm:self-auto"
                >
                  <Pencil className="w-4 h-4" />
                  Edit profile
                </button>
              )}
            </div>

            {profileFeedback.message && (
              <div
                role="alert"
                className={`mb-6 p-3.5 rounded-lg border text-sm font-medium ${
                  profileFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {profileFeedback.message}
              </div>
            )}

            {isProfileLoading ? (
              <div className="space-y-4">
                <div className="h-20 rounded-lg bg-slate-100" />
                <div className="h-12 rounded-lg bg-slate-100" />
                <div className="h-24 rounded-lg bg-slate-100" />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <UserAvatar user={previewUser} size="md" className="w-20 h-20 text-2xl shrink-0" />
                  <div>
                    <div className="text-base font-semibold text-[#131B2B]">
                      {previewUser.name || 'Your account'}
                    </div>
                    <p className="text-sm text-slate-600 mt-0.5">{user?.email || ''}</p>
                    <p className="text-xs text-slate-500 mt-1 capitalize">{userType} account</p>

                    {isEditingProfile && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={handleAvatarFileChange}
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-3.5 py-1.5 border border-slate-300 text-[#131B2B] rounded-lg hover:bg-slate-50 text-xs font-medium inline-flex items-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload photo
                        </button>
                        {formData.avatarUrl && (
                          <button
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, avatarUrl: null }))}
                            className="px-3 py-1.5 text-red-700 hover:bg-red-50 rounded-lg text-xs font-medium"
                          >
                            Remove photo
                          </button>
                        )}
                        <span className="text-xs text-slate-500 w-full">
                          JPG, PNG, or WebP up to 1 MB
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="settings-first-name" className="block text-sm font-medium text-slate-700 mb-2">
                      First name
                    </label>
                    <input
                      id="settings-first-name"
                      type="text"
                      disabled={!isEditingProfile}
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={inputBaseClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="settings-last-name" className="block text-sm font-medium text-slate-700 mb-2">
                      Last name <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="settings-last-name"
                      type="text"
                      disabled={!isEditingProfile}
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="settings-email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    id="settings-email"
                    type="email"
                    value={formData.email}
                    disabled
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <label htmlFor="settings-bio" className="block text-sm font-medium text-slate-700 mb-2">
                    Bio <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="settings-bio"
                    disabled={!isEditingProfile}
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={4}
                    maxLength={1000}
                    className={inputBaseClass}
                    placeholder="Share your background and the kind of weekend projects you enjoy."
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="settings-location" className="block text-sm font-medium text-slate-700 mb-2">
                      Location <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="settings-location"
                      type="text"
                      disabled={!isEditingProfile}
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className={inputBaseClass}
                      placeholder="City, Country or Remote"
                    />
                  </div>
                  <div>
                    <label htmlFor="settings-website" className="block text-sm font-medium text-slate-700 mb-2">
                      Website <span className="text-slate-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="settings-website"
                      type="url"
                      disabled={!isEditingProfile}
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className={inputBaseClass}
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                {userType === 'professional' && (
                  <>
                    <div>
                      <label htmlFor="settings-skill-input" className="block text-sm font-medium text-slate-700 mb-2">
                        Skills <span className="text-slate-500 font-normal">(optional)</span>
                      </label>
                      {formData.skills.length > 0 ? (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {formData.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#CFEAE0]/60 text-[#131B2B] rounded-md text-sm"
                            >
                              {skill}
                              {isEditingProfile && (
                                <button
                                  type="button"
                                  aria-label={`Remove ${skill}`}
                                  onClick={() => handleSkillRemove(skill)}
                                  className="text-slate-600 hover:text-[#131B2B]"
                                >
                                  ×
                                </button>
                              )}
                            </span>
                          ))}
                        </div>
                      ) : !isEditingProfile ? (
                        <p className="text-sm text-slate-500 mb-2">No skills added yet.</p>
                      ) : null}
                      {isEditingProfile && (
                        <div className="flex gap-2">
                          <input
                            id="settings-skill-input"
                            type="text"
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            placeholder="e.g., React, Figma, PostgreSQL"
                            className="flex-1 px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                handleSkillAdd(skillInput)
                              }
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => handleSkillAdd(skillInput)}
                            className="px-4 py-2.5 border border-slate-300 text-[#131B2B] rounded-lg hover:bg-slate-50 text-sm font-medium"
                          >
                            Add skill
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="settings-rate" className="block text-sm font-medium text-slate-700 mb-2">
                          Reference hourly rate (USD) <span className="text-slate-500 font-normal">(optional)</span>
                        </label>
                        <input
                          id="settings-rate"
                          type="number"
                          min="0"
                          max="2000"
                          disabled={!isEditingProfile}
                          value={formData.hourlyRate}
                          onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                          className={inputBaseClass}
                          placeholder="75"
                        />
                      </div>
                      <div>
                        <label htmlFor="settings-availability" className="block text-sm font-medium text-slate-700 mb-2">
                          Availability
                        </label>
                        <select
                          id="settings-availability"
                          disabled={!isEditingProfile}
                          value={formData.availability}
                          onChange={(e) => handleInputChange('availability', e.target.value)}
                          className={inputBaseClass}
                        >
                          <option value="weekends">Weekends only</option>
                          <option value="evenings">Evenings</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {userType === 'founder' && (
                  <>
                    <div>
                      <label htmlFor="settings-company" className="block text-sm font-medium text-slate-700 mb-2">
                        Company name <span className="text-slate-500 font-normal">(optional)</span>
                      </label>
                      <input
                        id="settings-company"
                        type="text"
                        disabled={!isEditingProfile}
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="settings-company-size" className="block text-sm font-medium text-slate-700 mb-2">
                          Company size
                        </label>
                        <select
                          id="settings-company-size"
                          disabled={!isEditingProfile}
                          value={formData.companySize}
                          onChange={(e) => handleInputChange('companySize', e.target.value)}
                          className={inputBaseClass}
                        >
                          <option value="1">Just me</option>
                          <option value="2-5">2-5 employees</option>
                          <option value="6-10">6-10 employees</option>
                          <option value="11-50">11-50 employees</option>
                          <option value="50+">50+ employees</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="settings-industry" className="block text-sm font-medium text-slate-700 mb-2">
                          Industry
                        </label>
                        <select
                          id="settings-industry"
                          disabled={!isEditingProfile}
                          value={formData.industry}
                          onChange={(e) => handleInputChange('industry', e.target.value)}
                          className={inputBaseClass}
                        >
                          <option value="SaaS">SaaS</option>
                          <option value="E-commerce">E-commerce</option>
                          <option value="FinTech">FinTech</option>
                          <option value="HealthTech">HealthTech</option>
                          <option value="EdTech">EdTech</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {isEditingProfile && (
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      disabled={updateProfile.isPending}
                      onClick={handleCancelEdit}
                      className="px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium text-sm disabled:opacity-60"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={updateProfile.isPending}
                      className="px-5 py-2.5 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm inline-flex items-center gap-2 disabled:opacity-60"
                    >
                      <Save className="w-4 h-4" />
                      {updateProfile.isPending ? 'Saving...' : 'Save profile'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        )}

        {currentTab === 'notifications' && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-[#131B2B] mb-2">Notification Preferences</h2>
            <p className="text-sm text-slate-600 mb-6">
              Email delivery will be connected in a future phase. Preferences below are stored for this session.
            </p>

            <div className="space-y-6">
              {[
                { key: 'emailNotifications', title: 'Email notifications', desc: 'Receive notifications via email' },
                { key: 'projectUpdates', title: 'Project updates', desc: 'Get notified about project status changes' },
                { key: 'weeklyDigest', title: 'Weekly digest', desc: 'Weekly summary of new projects and updates' },
                { key: 'marketingEmails', title: 'Product updates', desc: 'Occasional notes about new features' }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-[#131B2B]">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={formData[item.key]}
                      onChange={(e) => handleInputChange(item.key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[#5B91A3] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2F4A63]" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'security' && (
          <div className="space-y-6">
            <form
              onSubmit={handleUpdatePassword}
              className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200"
            >
              <h2 className="text-2xl font-bold text-[#131B2B] mb-2">
                {hasPassword ? 'Change Password' : 'Set a Password'}
              </h2>
              {!hasPassword && (
                <p className="text-sm text-slate-600 mb-6">
                  You signed in with Google. Set a password if you also want to sign in with email.
                </p>
              )}

              {passwordFeedback.message && (
                <div
                  role="alert"
                  className={`mb-5 p-3.5 rounded-lg border text-sm font-medium ${
                    passwordFeedback.type === 'success'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-red-50 border-red-300 text-red-900'
                  }`}
                >
                  {passwordFeedback.message}
                </div>
              )}

              <div className="space-y-4">
                {hasPassword && (
                  <div>
                    <label htmlFor="settings-current-password" className="block text-sm font-medium text-slate-700 mb-2">
                      Current password
                    </label>
                    <div className="relative">
                      <input
                        id="settings-current-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={formData.currentPassword}
                        onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                        className="w-full px-4 py-2.5 pr-12 border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-[#131B2B] rounded"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="settings-new-password" className="block text-sm font-medium text-slate-700 mb-2">
                    New password
                  </label>
                  <input
                    id="settings-new-password"
                    type="password"
                    autoComplete="new-password"
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
                  />
                  <ul className="mt-2 space-y-1 text-xs" aria-live="polite">
                    {passwordRules.map((rule) => (
                      <li
                        key={rule.label}
                        className={`flex items-center gap-1.5 ${rule.met ? 'text-emerald-700 font-medium' : 'text-slate-600'}`}
                      >
                        <Check className={`w-3.5 h-3.5 ${rule.met ? 'text-emerald-700 opacity-100' : 'opacity-30'}`} />
                        {rule.label}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <label htmlFor="settings-confirm-password" className="block text-sm font-medium text-slate-700 mb-2">
                    Confirm new password
                  </label>
                  <input
                    id="settings-confirm-password"
                    type="password"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91A3]"
                  />
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    type="submit"
                    disabled={changePassword.isPending}
                    className="px-5 py-2.5 bg-[#2F4A63] text-white rounded-lg hover:bg-[#131B2B] font-medium text-sm disabled:opacity-60"
                  >
                    {changePassword.isPending
                      ? 'Updating...'
                      : hasPassword
                      ? 'Update password'
                      : 'Set password'}
                  </button>
                </div>
              </div>
            </form>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-red-200">
              <h2 className="text-2xl font-bold text-red-700 mb-2">Danger Zone</h2>
              <p className="text-sm text-slate-600 mb-5">
                Deleting your account permanently removes your profile, projects, and applications. This cannot be undone.
              </p>

              {deleteError && (
                <div role="alert" className="mb-4 p-3 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800">
                  {deleteError}
                </div>
              )}

              {!confirmDeleteOpen ? (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(true)}
                  className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium text-sm inline-flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete account
                </button>
              ) : (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-red-900 font-medium">
                    Confirm permanent deletion of {user?.email}?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteOpen(false)}
                      className="px-3.5 py-2 border border-slate-300 bg-white text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={deleteAccount.isPending}
                      onClick={handleDeleteAccount}
                      className="px-3.5 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-60"
                    >
                      {deleteAccount.isPending ? 'Deleting...' : 'Permanently delete'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentTab === 'billing' && (
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-[#131B2B] mb-6">Billing &amp; Payments</h2>

            <div className="space-y-6">
              <div className="bg-[#CFEAE0]/50 border border-[#5B91A3]/40 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#2F4A63] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-medium text-[#131B2B]">Success Fee Model</h3>
                    <p className="text-sm text-[#2F4A63] mt-1">
                      SideStake charges a $29 flat success fee only when projects are completed.
                      No upfront costs or monthly subscriptions.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#131B2B] mb-3">Payment History</h3>
                {isPaymentsLoading ? (
                  <div className="h-20 rounded-lg bg-slate-100" />
                ) : (paymentsData?.payments?.length ?? 0) === 0 ? (
                  <div className="border border-slate-200 rounded-lg p-6 text-center text-sm text-slate-600">
                    {paymentsData?.configured
                      ? 'No completion fee payments yet.'
                      : 'Stripe test mode is ready to connect. Add STRIPE_SECRET_KEY in server/.env to enable $29 checkout.'}
                  </div>
                ) : (
                  <>
                    <div className="sm:hidden space-y-3">
                      {paymentsData.payments.map((row) => (
                        <div key={row.id} className="border border-slate-200 rounded-lg p-4 flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-medium text-[#131B2B]">{row.projectTitle}</p>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {row.paidAt ? new Date(row.paidAt).toLocaleDateString() : 'Pending'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-[#131B2B] tabular-nums">
                              ${(row.amountCents / 100).toFixed(2)}
                            </p>
                            <span className={`inline-flex px-2 py-0.5 mt-1 text-xs font-medium rounded-full capitalize ${
                              row.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="hidden sm:block border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Date</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Project</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Amount</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {paymentsData.payments.map((row) => (
                            <tr key={row.id}>
                              <td className="px-4 py-3 text-sm text-slate-700">
                                {row.paidAt ? new Date(row.paidAt).toLocaleDateString() : 'Pending'}
                              </td>
                              <td className="px-4 py-3 text-sm font-medium text-[#131B2B]">{row.projectTitle}</td>
                              <td className="px-4 py-3 text-sm font-medium text-[#131B2B] tabular-nums">
                                ${(row.amountCents / 100).toFixed(2)}
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full capitalize ${
                                  row.status === 'paid'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#131B2B] mb-3">Payment Method</h3>
                <div className="border border-slate-200 rounded-lg p-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#CFEAE0] rounded-lg flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-[#2F4A63]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#131B2B] text-sm">No payment method required yet</p>
                    <p className="text-xs text-slate-600">You only pay $29 per completed project.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Settings
