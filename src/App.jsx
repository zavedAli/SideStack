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
import DashboardLayout, { MaybeDashboardLayout } from './components/ui/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserRouter>
        <Routes>
          {/* Standalone public routes */}
          <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
          <Route path="/projects/:id" element={<PageTransition><ProjectDetail /></PageTransition>} />
          <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
          <Route path="/signup" element={<PageTransition><SignupPage /></PageTransition>} />

          {/* Shared routes: persistent sidebar when signed in */}
          <Route element={<MaybeDashboardLayout />}>
            <Route path="/projects" element={<ProjectListing />} />
            <Route path="/professionals" element={<ProfessionalListing />} />
          </Route>

          {/* Persistent workspace layout routes */}
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route
              path="/dashboard/founder"
              element={
                <ProtectedRoute role="founder">
                  <FounderDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/professional"
              element={
                <ProtectedRoute role="professional">
                  <ProfessionalDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/post-project"
              element={
                <ProtectedRoute role="founder">
                  <PostProject />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:id/edit"
              element={
                <ProtectedRoute role="founder">
                  <PostProject />
                </ProtectedRoute>
              }
            />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
