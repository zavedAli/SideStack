import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, MapPin, Clock, MessageCircle, Code, Palette, TrendingUp, Shield, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'

function ProfessionalListing() {
  const [filters, setFilters] = useState({
    skill: 'all',
    experience: 'all',
    availability: 'all',
    search: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const itemsPerPage = 6

  const professionals = [
    {
      id: 1,
      name: 'Sarah Kim',
      title: 'Senior Frontend Developer',
      avatar: 'SK',
      skills: ['React', 'TypeScript', 'Next.js'],
      experience: '5+ years',
      rating: 4.9,
      reviews: 23,
      location: 'Remote',
      availability: 'Available weekends',
      hourlyRate: '$75/hr',
      equityPreference: '0.1% - 0.3%',
      completedProjects: 12,
      bio: 'Specialized in building scalable React applications. Love working on early-stage startups and turning ideas into reality.',
      icon: Code,
      lastActive: '2 hours ago'
    },
    {
      id: 2,
      name: 'Alex Chen',
      title: 'Product Designer',
      avatar: 'AC',
      skills: ['UI/UX', 'Figma', 'Branding'],
      experience: '4+ years',
      rating: 4.8,
      reviews: 18,
      location: 'Remote',
      availability: 'Available weekends',
      hourlyRate: '$65/hr',
      equityPreference: '0.15% - 0.4%',
      completedProjects: 8,
      bio: 'Creating beautiful, user-centered designs for SaaS and mobile apps. Passionate about early-stage product development.',
      icon: Palette,
      lastActive: '1 day ago'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      title: 'Growth Marketing Specialist',
      avatar: 'MR',
      skills: ['SEO', 'Content', 'Analytics'],
      experience: '6+ years',
      rating: 5.0,
      reviews: 31,
      location: 'Remote',
      availability: 'Available weekends',
      hourlyRate: '$70/hr',
      equityPreference: '0.2% - 0.5%',
      completedProjects: 15,
      bio: 'Helping startups grow from 0 to 10k users. Expert in content marketing, SEO, and conversion optimization.',
      icon: TrendingUp,
      lastActive: '3 hours ago'
    },
    {
      id: 4,
      name: 'David Park',
      title: 'Backend Engineer',
      avatar: 'DP',
      skills: ['Node.js', 'Python', 'AWS'],
      experience: '7+ years',
      rating: 4.7,
      reviews: 19,
      location: 'Remote',
      availability: 'Available weekends',
      hourlyRate: '$80/hr',
      equityPreference: '0.1% - 0.25%',
      completedProjects: 10,
      bio: 'Building robust backend systems and APIs. Experienced with microservices, databases, and cloud infrastructure.',
      icon: Shield,
      lastActive: '5 hours ago'
    }
  ]

  const filteredProfessionals = professionals.filter(pro => {
    const matchesSearch = pro.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         pro.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         pro.skills.some(skill => skill.toLowerCase().includes(filters.search.toLowerCase()))
    return matchesSearch
  })

  const totalPages = Math.ceil(filteredProfessionals.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProfessionals = filteredProfessionals.slice(startIndex, startIndex + itemsPerPage)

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
                <Link to="/dashboard/founder" className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200">
                  Back to Dashboard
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Weekend Professionals</h1>
          <p className="text-gray-600">Find skilled professionals available for weekend equity projects</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 lg:sticky lg:top-8 animate-fade-in hover-lift">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search professionals..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Skill Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Skill</label>
                <select
                  value={filters.skill}
                  onChange={(e) => setFilters(prev => ({ ...prev, skill: e.target.value }))}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="all">All Skills</option>
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="design">Design</option>
                  <option value="marketing">Marketing</option>
                </select>
              </div>

              {/* Experience Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                <select
                  value={filters.experience}
                  onChange={(e) => setFilters(prev => ({ ...prev, experience: e.target.value }))}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="all">All Levels</option>
                  <option value="junior">2-3 years</option>
                  <option value="mid">4-6 years</option>
                  <option value="senior">7+ years</option>
                </select>
              </div>

              {/* Quick Stats */}
              <div className="pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-600">
                  <div className="flex justify-between mb-2">
                    <span>Total Professionals</span>
                    <span className="font-medium">{professionals.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Available Now</span>
                    <span className="font-medium">{filteredProfessionals.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professionals Grid */}
          <div className="lg:col-span-3">
            <div className="grid gap-6">
              {paginatedProfessionals.map((professional, index) => {
                const Icon = professional.icon;
                return (
                  <div key={professional.id} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 hover:border-blue-200 animate-fade-in hover-lift hover-glow group" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                      {/* Avatar & Basic Info */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg mb-3">
                          {professional.avatar}
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{professional.rating}</span>
                          </div>
                          <div className="text-xs text-gray-500">({professional.reviews} reviews)</div>
                        </div>
                      </div>

                      {/* Main Content */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row items-start justify-between mb-3 gap-2 sm:gap-0">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{professional.name}</h3>
                            <p className="text-gray-600 mb-2">{professional.title}</p>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-gray-500 mb-3">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {professional.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {professional.availability}
                              </span>
                              <span>Last active: {professional.lastActive}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-blue-600 mb-1">{professional.equityPreference}</div>
                            <div className="text-sm text-gray-500">Equity range</div>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4 leading-relaxed">{professional.bio}</p>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                              Weekend Available
                            </span>
                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                              {professional.experience}
                            </span>
                            {professional.skills.slice(0, 2).map(skill => (
                              <span key={skill} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                                {skill}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-sm text-gray-600">
                              {professional.completedProjects} projects completed
                            </div>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm hover-glow inline-flex items-center gap-2">
                              <MessageCircle className="w-4 h-4" />
                              Send Offer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 text-sm text-gray-600">
                  {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {paginatedProfessionals.length === 0 && (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No professionals found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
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
                to="/dashboard/founder" 
                className="block py-2 text-gray-600 hover:text-gray-900 font-medium"
                onClick={() => setSidebarOpen(false)}
              >
                Back to Dashboard
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProfessionalListing