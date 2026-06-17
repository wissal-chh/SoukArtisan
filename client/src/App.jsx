import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Home from './pages/Home'
import ClientDashboard from './pages/ClientDashboard'
import ArtisanDashboard from './pages/ArtisanDashboard'
import ArtisanProfile from './pages/ArtisanProfile'
import BrowseArtisans from './pages/BrowseArtisans'
import CategoryView from './pages/CategoryView'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/browse-artisans" element={<BrowseArtisans />} />
            <Route path="/artisan/:id" element={<ArtisanProfile />} />
            <Route path="/category/:id" element={<CategoryView />} />
            <Route
              path="/client-dashboard"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ClientDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/artisan-dashboard"
              element={
                <ProtectedRoute allowedRoles={['artisan']}>
                  <ArtisanDashboard />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
