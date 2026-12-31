import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ProjectListing from './pages/ProjectListing'
import ProjectDetail from './pages/ProjectDetail'
import FounderDashboard from './pages/FounderDashboard'
import ProfessionalDashboard from './pages/ProfessionalDashboard'
import ProfessionalListing from './pages/ProfessionalListing'
import PostProject from './pages/PostProject'
import Settings from './pages/Settings'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import PageTransition from './components/ui/PageTransition'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserRouter>
        <PageTransition>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/projects" element={<ProjectListing />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/dashboard/founder" element={<FounderDashboard />} />
            <Route path="/dashboard/professional" element={<ProfessionalDashboard />} />
            <Route path="/professionals" element={<ProfessionalListing />} />
            <Route path="/post-project" element={<PostProject />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Routes>
        </PageTransition>
      </BrowserRouter>
    </div>
  )
}

export default App
