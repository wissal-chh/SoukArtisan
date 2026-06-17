import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { artisanCategories } from '../data/artisanData'
import { fetchArtisans } from '../api'

export default function BrowseArtisans() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState(null)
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

  const filteredCategories = artisanCategories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  )

  const artisansByCategory = useMemo(() => {
    return artisans.reduce((map, artisan) => {
      const category = artisan.category || artisan.profession || ''
      if (!map[category]) {
        map[category] = []
      }
      map[category].push(artisan)
      return map
    }, {})
  }, [artisans])

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-[#3e2d26]">Tous les artisans</h1>
          <p className="mt-2 text-[#6f5d53]">Parcourez nos différentes catégories d'artisans</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="rounded-2xl bg-[#f8f0eb] px-4 py-2 text-sm text-[#3e2d26] transition hover:bg-[#e8d4cd]"
        >
          ← Retour
        </button>
      </div>

      <div className="mb-8 rounded-3xl border border-[#869B7E] bg-white/90 p-6 shadow-2xl shadow-[#d9c7be]/40">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Recherche une catégorie d'artisans..."
          className="w-full rounded-2xl border border-[#869B7E] bg-[#f3e8e3] px-4 py-3 text-[#3e2d26] outline-none transition focus:border-[#7F2020] focus:ring-2 focus:ring-[#7F2020]/20"
        />
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#869B7E] border-t-[#7F2020]"></div>
          <p className="text-[#6f5d53]">Chargement des artisans...</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-rose-600">{error}</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => {
            const categoryArtisans = artisansByCategory[category.name] || []
            return (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                className="cursor-pointer rounded-3xl border border-[#869B7E] bg-white/90 p-6 transition hover:-translate-y-1 hover:border-[#869B7E]/40 shadow-2xl shadow-[#d9c7be]/40"
              >
                <div className="mb-4">
                  <div className="mb-3 text-5xl">{category.emoji}</div>
                  <h3 className="text-2xl font-semibold text-[#3e2d26]">{category.name}</h3>
                </div>
                <p className="text-sm text-[#6f5d53] mb-4">{category.description}</p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-[#7F2020] mb-2">Services proposés:</p>
                  <ul className="space-y-1">
                    {category.services.slice(0, 2).map((service, index) => (
                      <li key={index} className="text-xs text-[#8a7a6e]">• {service}</li>
                    ))}
                    {category.services.length > 2 && (
                      <li className="text-xs text-[#8a7a6e]">• +{category.services.length - 2} autres services</li>
                    )}
                  </ul>
                </div>

                {selectedCategory === category.id && (
                  <div className="mt-6 border-t border-[#869B7E]/30 pt-4">
                    <p className="font-semibold text-[#3e2d26] mb-3">Artisans disponibles:</p>
                    {categoryArtisans.length === 0 ? (
                      <p className="text-sm text-[#6f5d53]">Aucun artisan disponible pour cette catégorie.</p>
                    ) : (
                      <div className="space-y-2">
                        {categoryArtisans.map((artisan) => (
                          <div
                            key={artisan._id || artisan.id}
                            onClick={(e) => {
                              e.stopPropagation()
                              navigate(`/artisan/${artisan._id || artisan.id}`)
                            }}
                            className="rounded-2xl border border-[#869B7E]/30 bg-[#7F2020]/10 p-3 transition hover:bg-[#7F2020]/20 cursor-pointer"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-[#3e2d26] text-sm">{artisan.name}</p>
                                <p className="text-xs text-[#6f5d53]">{artisan.experience || 'Expérience non renseignée'}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[#7F2020] text-sm">⭐ {artisan.rating || 0}</p>
                                <p className="text-xs text-[#6f5d53]">{artisan.projects || 0} projets</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(`/category/${category.id}`)
                  }}
                  className="mt-4 w-full rounded-2xl bg-[#7F2020] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#a12a2a]"
                >
                  Voir tous les artisans
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
