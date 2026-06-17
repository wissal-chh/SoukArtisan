import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/browse-artisans?search=${searchQuery}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 border-b border-[#869B7E]/30 bg-white/95 backdrop-blur-sm text-[#7F2020] shadow-lg">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Logo onClick={() => navigate('/')} />
          </div>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => navigate('/')}
              className={`transition font-medium ${
                isActive('/') ? 'text-[#7F2020]' : 'text-[#869B7E] hover:text-[#7F2020]'
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => navigate('/browse-artisans')}
              className={`transition font-medium ${
                isActive('/browse-artisans') ? 'text-[#7F2020]' : 'text-[#869B7E] hover:text-[#7F2020]'
              }`}
            >
              Explorer
            </button>
            {user && user.role === 'client' && (
              <button
                onClick={() => navigate('/client-dashboard')}
                className={`transition font-medium ${
                  isActive('/client-dashboard') ? 'text-[#7F2020]' : 'text-[#869B7E] hover:text-[#7F2020]'
                }`}
              >
                Client
              </button>
            )}
            {user && user.role === 'artisan' && (
              <button
                onClick={() => navigate('/artisan-dashboard')}
                className={`transition font-medium ${
                  isActive('/artisan-dashboard') ? 'text-[#7F2020]' : 'text-[#869B7E] hover:text-[#7F2020]'
                }`}
              >
                Artisan
              </button>
            )}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden mx-4 lg:block lg:w-64">
            <div className="relative">
              <input
                type="text"
                placeholder="Chercher un artisan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-[#869B7E]/30 bg-[#869B7E]/5 px-3 py-1.5 text-sm text-[#7F2020] placeholder-[#869B7E]/60 transition focus:border-[#7F2020] focus:outline-none focus:ring-2 focus:ring-[#7F2020]/20"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7F2020] transition hover:text-[#7F2020]/80"
              >
                🔍
              </button>
            </div>
          </form>

          {/* Auth Section */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="hidden md:flex items-center gap-3 rounded-lg bg-[#7F2020]/10 px-4 py-2 transition hover:bg-[#7F2020]/20"
              >
                <span className="text-sm font-semibold text-[#7F2020]">{user.name || user.email}</span>
                <span className="text-lg">👤</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white border border-[#869B7E]/30 shadow-lg">
                  <div className="px-4 py-3 border-b border-[#869B7E]/30">
                    <p className="text-sm font-semibold text-[#3e2d26]">{user.name || user.email}</p>
                    <p className="text-xs text-[#869B7E]">{user.role === 'artisan' ? 'Artisan' : 'Client'}</p>
                  </div>
                  <button
                    onClick={() => {
                      if (user.role === 'artisan') {
                        navigate('/artisan-dashboard')
                      } else {
                        navigate('/client-dashboard')
                      }
                      setUserMenuOpen(false)
                    }}
                    className="block w-full px-4 py-2 text-left text-sm text-[#7F2020] transition hover:bg-[#869B7E]/10"
                  >
                    Mon espace
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left text-sm text-rose-600 transition hover:bg-rose-50 border-t border-[#869B7E]/30"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="hidden rounded-lg bg-[#7F2020] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#8d2626] md:block"
            >
              Connexion
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg bg-[#869B7E]/10 p-2 text-[#7F2020] md:hidden hover:bg-[#869B7E]/20"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mt-4 space-y-3 border-t border-[#869B7E]/30 pt-4 md:hidden">
            <button
              onClick={() => {
                navigate('/')
                setMobileMenuOpen(false)
              }}
              className="block w-full rounded-lg px-4 py-2 text-left text-[#869B7E] transition hover:bg-[#869B7E]/10 hover:text-[#7F2020]"
            >
              Accueil
            </button>
            <button
              onClick={() => {
                navigate('/browse-artisans')
                setMobileMenuOpen(false)
              }}
              className="block w-full rounded-lg px-4 py-2 text-left text-[#869B7E] transition hover:bg-[#869B7E]/10 hover:text-[#7F2020]"
            >
              Explorer
            </button>
            {user && user.role === 'client' && (
              <button
                onClick={() => {
                  navigate('/client-dashboard')
                  setMobileMenuOpen(false)
                }}
                className="block w-full rounded-lg px-4 py-2 text-left text-[#869B7E] transition hover:bg-[#869B7E]/10 hover:text-[#7F2020]"
              >
                Client
              </button>
            )}
            {user && user.role === 'artisan' && (
              <button
                onClick={() => {
                  navigate('/artisan-dashboard')
                  setMobileMenuOpen(false)
                }}
                className="block w-full rounded-lg px-4 py-2 text-left text-[#869B7E] transition hover:bg-[#869B7E]/10 hover:text-[#7F2020]"
              >
                Artisan
              </button>
            )}
            <form onSubmit={handleSearch} className="px-4 py-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Chercher un artisan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-[#869B7E]/30 bg-[#869B7E]/5 px-4 py-2 text-[#7F2020] placeholder-[#869B7E]/60 transition focus:border-[#7F2020] focus:outline-none"
                />
              </div>
            </form>
            {user ? (
              <button
                onClick={handleLogout}
                className="block w-full rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                Déconnexion
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate('/login')
                  setMobileMenuOpen(false)
                }}
                className="block w-full rounded-lg bg-[#7F2020] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#7F2020]/90"
              >
                Connexion
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
