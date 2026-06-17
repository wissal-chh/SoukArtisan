import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchArtisans } from '../api'

export default function ClientDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [search, setSearch] = useState('')
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadArtisans = async () => {
      try {
        const data = await fetchArtisans()
        setArtisans(data)
      } catch (err) {
        setError(err.message || 'Impossible de charger les artisans')
      } finally {
        setLoading(false)
      }
    }

    loadArtisans()
  }, [])

  const filteredArtisans = artisans.filter((a) =>
    (a.profession || a.category || '')
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    (a.name || '').toLowerCase().includes(search.toLowerCase())
  )

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-[#7F2020]">
            Bienvenue, {user?.name || 'Client'}
          </h1>
          <p className="mt-2 text-[#6f5d53]">Trouvez les meilleurs artisans pour vos projets</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigate('/browse-artisans')}
            className="rounded-2xl bg-[#7F2020] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a12a2a]"
          >
            Parcourir toutes les catégories
          </button>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-[#f8f0eb] px-4 py-2 text-sm text-[#3e2d26] transition hover:bg-[#e8d4cd]"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <div className="mb-8 rounded-3xl border border-[#869B7E] bg-white/95 p-6 shadow-2xl shadow-[#d9c7be]/40">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Recherche par métier ou nom d'artisan..."
          className="w-full rounded-2xl border border-[#869B7E] bg-white px-4 py-3 text-[#3e2d26] outline-none transition focus:border-[#7F2020] focus:ring-2 focus:ring-[#7F2020]/20"
        />
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#869B7E] border-t-[#7F2020]"></div>
          <p className="text-[#6f5d53]">Chargement des artisans...</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-rose-600">{error}</p>
        </div>
      ) : filteredArtisans.length === 0 ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-[#6f5d53]">Aucun artisan trouvé.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArtisans.map((artisan) => (
            <article
              key={artisan._id}
              onClick={() => navigate(`/artisan/${artisan._id}`)}
              className="cursor-pointer rounded-3xl border border-[#869B7E] bg-white/95 p-6 transition hover:-translate-y-1 hover:border-[#7F2020]/40 hover:bg-[#f8f0eb] shadow-2xl shadow-[#d9c7be]/40"
            >
              <div className="mb-4 text-5xl">{artisan.image || '🔧'}</div>
              <h3 className="text-xl font-semibold text-[#3e2d26]">{artisan.name}</h3>
              <p className="mt-1 text-sm text-[#7F2020]">{artisan.profession || artisan.category || 'Artisan'}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-[#7F2020]">⭐</span>
                  <span className="text-sm text-[#6f5d53]">{artisan.rating || 0}</span>
                </div>
                <span className="text-sm text-[#8a7a6e]">{artisan.projects || 0} projets</span>
              </div>
              <button
                className="mt-4 w-full rounded-2xl bg-[#7F2020] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#a12a2a]"
              >
                Voir le profil
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
